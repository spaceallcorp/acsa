#!/usr/bin/env python3
"""
Keep-Alive WebDAV deployment script for shared cPanel hosting (no SSH/SFTP/FTP).

Advantages over shell curl loops:
- Zero external dependencies (Python 3 stdlib only; no xmlstarlet/pip needed)
- Reuses a single persistent HTTPS Keep-Alive connection to avoid triggering
  cPanel CSF/Imunify360 connection-rate limits (PORTFLOOD / CT_LIMIT)
- Uses Depth: 1 PROPFIND cleanup (recursive directory DELETE in 1 request)
- Deduplicates MKCOL (creates each remote folder at most once)
- Uploads with direct PUT and only falls back to DELETE on HTTP 409 Conflict
- Clear diagnostics distinguishing DNS, firewall timeout, and HTTP 401/403 auth errors

Usage (CI or local):
  WEBDISK_USERNAME=... WEBDISK_PASSWORD=... python3 scripts/deploy-webdav.py
  WEBDISK_USERNAME=... WEBDISK_PASSWORD=... python3 scripts/deploy-webdav.py --dry-run
"""

from __future__ import annotations

import argparse
import base64
import http.client
import os
import socket
import ssl
import sys
import time
import urllib.parse
import xml.etree.ElementTree as ET
from pathlib import Path

DEFAULT_WEBDISK_URL = "https://angolacables.com:2078"
DEFAULT_BUILD_DIR = "dist/part/browser"

PROTECTED_ITEMS = (
    "cgi-bin",
    ".well-known",
    ".tmb",
    "partners.angolacables.co.ao",
    "old_angolacables.co.ao",
    "angular.angolacables.co.ao",
    "old2_angolacables.co.ao",
    "site_update",
    ".user.ini",
    ".htaccess_bak",
    "old_angolacables.co.ao.zip",
    "routes-table",
)


class WebDAVClient:
    def __init__(self, base_url: str, username: str, password: str, timeout: int = 30) -> None:
        parsed = urllib.parse.urlparse(base_url.rstrip("/"))
        if parsed.scheme not in ("https", "http") or not parsed.hostname:
            raise ValueError(f"Invalid WEBDISK_URL: {base_url}")

        self.base_url = base_url.rstrip("/")
        self.scheme = parsed.scheme
        self.host = parsed.hostname
        self.port = parsed.port or (443 if self.scheme == "https" else 80)
        self.base_path = parsed.path.rstrip("/")
        self.timeout = timeout

        token = base64.b64encode(f"{username}:{password}".encode("utf-8")).decode("ascii")
        self.auth_header = f"Basic {token}"
        self.ssl_context = ssl.create_default_context() if self.scheme == "https" else None
        self.conn: http.client.HTTPConnection | None = None
        self.reconnect_count = 0

    def _connect(self) -> http.client.HTTPConnection:
        if self.conn is None:
            if self.scheme == "https":
                self.conn = http.client.HTTPSConnection(
                    self.host,
                    self.port,
                    timeout=self.timeout,
                    context=self.ssl_context,
                )
            else:
                self.conn = http.client.HTTPConnection(
                    self.host,
                    self.port,
                    timeout=self.timeout,
                )
        return self.conn

    def close(self) -> None:
        if self.conn is not None:
            try:
                self.conn.close()
            except Exception:
                pass
            self.conn = None

    def _full_path(self, rel_path: str) -> str:
        clean = rel_path.lstrip("/")
        encoded = urllib.parse.quote(clean, safe="/")
        if not encoded:
            return f"{self.base_path}/"
        return f"{self.base_path}/{encoded}"

    def request(
        self,
        method: str,
        rel_path: str,
        body: bytes | None = None,
        extra_headers: dict[str, str] | None = None,
        retries: int = 3,
    ) -> tuple[int, bytes]:
        headers = {
            "Authorization": self.auth_header,
            "Connection": "keep-alive",
            "User-Agent": "ACSA-WebDAV-Deploy/2.0",
        }
        if body is not None:
            headers["Content-Length"] = str(len(body))
        if extra_headers:
            headers.update(extra_headers)

        target = self._full_path(rel_path)
        last_err: Exception | None = None

        for attempt in range(1, retries + 1):
            try:
                conn = self._connect()
                conn.request(method, target, body=body, headers=headers)
                resp = conn.getresponse()
                data = resp.read()
                status = resp.status

                if resp.getheader("Connection", "").lower() == "close":
                    self.close()
                return status, data
            except (
                http.client.RemoteDisconnected,
                http.client.CannotSendRequest,
                http.client.ResponseNotReady,
                http.client.BadStatusLine,
                BrokenPipeError,
                ConnectionResetError,
            ) as err:
                # Server closed an idle/maxed keep-alive socket; reconnect cleanly
                last_err = err
                self.close()
                self.reconnect_count += 1
                if attempt < retries:
                    time.sleep(0.4 * attempt)
            except (TimeoutError, socket.timeout, OSError) as err:
                last_err = err
                self.close()
                if attempt < retries:
                    time.sleep(2 * attempt)

        assert last_err is not None
        raise last_err


def is_protected(item_name: str) -> bool:
    clean = item_name.strip("/")
    return any(clean == p or clean.startswith(p + "/") for p in PROTECTED_ITEMS)


def list_root_items(client: WebDAVClient) -> list[tuple[str, bool]]:
    """Return top-level (relative_name, is_dir) entries from PROPFIND / (Depth: 1)."""
    status, data = client.request("PROPFIND", "/", extra_headers={"Depth": "1"})

    if status in (401, 403):
        print(
            f"❌ FATAL: WebDAV authentication failed (HTTP {status}). "
            "Verify WEBDISK_USERNAME and WEBDISK_PASSWORD.",
            file=sys.stderr,
        )
        sys.exit(1)

    if status not in (200, 207):
        print(
            f"❌ FATAL: Unexpected PROPFIND response from {client.base_url}/ (HTTP {status}).",
            file=sys.stderr,
        )
        sys.exit(1)

    items: list[tuple[str, bool]] = []
    root = ET.fromstring(data)
    base_prefix = client.base_path.strip("/")

    for elem in root.iter():
        if not elem.tag.endswith("href") or not elem.text:
            continue
        parsed_href = urllib.parse.urlparse(elem.text.strip())
        raw_path = urllib.parse.unquote(parsed_href.path)
        is_dir = raw_path.endswith("/")
        trimmed = raw_path.strip("/")

        if base_prefix and trimmed.startswith(base_prefix):
            trimmed = trimmed[len(base_prefix) :].strip("/")

        if not trimmed or "/" in trimmed:
            continue
        items.append((trimmed, is_dir))

    # Deduplicate preserving order
    seen: set[str] = set()
    unique: list[tuple[str, bool]] = []
    for name, is_dir in items:
        if name not in seen:
            seen.add(name)
            unique.append((name, is_dir))
    return unique


def main() -> int:
    parser = argparse.ArgumentParser(description="Deploy build folder to cPanel WebDAV via Keep-Alive.")
    parser.add_argument("--dry-run", action="store_true", help="Test connection and print plan without modifying remote files.")
    parser.add_argument("--timeout", type=int, default=30, help="Socket timeout in seconds (default: 30).")
    args = parser.parse_args()

    username = os.environ.get("WEBDISK_USERNAME", "").strip()
    password = os.environ.get("WEBDISK_PASSWORD", "").strip()
    webdisk_url = os.environ.get("WEBDISK_URL", "").strip() or DEFAULT_WEBDISK_URL
    build_dir = Path(os.environ.get("BUILD_DIR", "").strip() or DEFAULT_BUILD_DIR)

    if not username or not password:
        print("❌ FATAL: WEBDISK_USERNAME and WEBDISK_PASSWORD environment variables are required.", file=sys.stderr)
        return 1

    if not build_dir.is_dir():
        print(f"❌ FATAL: Build directory not found: {build_dir}", file=sys.stderr)
        return 1

    start_time = time.monotonic()
    client = WebDAVClient(webdisk_url, username, password, timeout=args.timeout)

    try:
        print(f"🔐 Testing WebDAV connection to {webdisk_url} (Keep-Alive, timeout={args.timeout}s)...")
        try:
            remote_items = list_root_items(client)
        except socket.gaierror as err:
            print(f"❌ FATAL: DNS resolution failed for {client.host}: {err}", file=sys.stderr)
            return 1
        except (TimeoutError, socket.timeout) as err:
            print(
                f"❌ FATAL: Connection timed out reaching {client.host}:{client.port} ({err}).\n"
                "   This typically means the hosting firewall (CSF / Imunify360 / geo-filter) "
                "is dropping packets from this runner IP on port 2078.",
                file=sys.stderr,
            )
            return 1
        except OSError as err:
            print(f"❌ FATAL: Network error connecting to {client.host}:{client.port}: {err}", file=sys.stderr)
            return 1

        print(f"✅ WebDAV authenticated ({len(remote_items)} top-level remote items found)")

        # Collect local files and unique parent directories
        local_files = sorted(p for p in build_dir.rglob("*") if p.is_file())
        unique_dirs: set[str] = set()
        for f in local_files:
            rel_parent = f.relative_to(build_dir).parent
            if rel_parent != Path("."):
                parts = rel_parent.parts
                for i in range(1, len(parts) + 1):
                    unique_dirs.add("/".join(parts[:i]))
        sorted_dirs = sorted(unique_dirs, key=lambda d: (d.count("/"), d))

        if args.dry_run:
            to_delete = [name for name, _ in remote_items if not is_protected(name)]
            preserved = [name for name, _ in remote_items if is_protected(name)]
            print(f"🧪 DRY RUN: would preserve {len(preserved)} protected items, delete {len(to_delete)} items, "
                  f"create {len(sorted_dirs)} directories, and upload {len(local_files)} files.")
            return 0

        # 1. Cleanup non-protected top-level items (WebDAV DELETE on a collection is recursive)
        print("🧹 Starting cleanup of non-protected remote items...")
        deleted = 0
        preserved_count = 0
        for name, is_dir in remote_items:
            if is_protected(name):
                print(f"🛡️ Preserving: {name}")
                preserved_count += 1
                continue

            del_path = f"{name}/" if is_dir else name
            status, _ = client.request("DELETE", del_path)
            if status in (200, 204, 404):
                deleted += 1
            else:
                # Fallback toggling trailing slash if server expects the opposite
                alt_path = name if is_dir else f"{name}/"
                alt_status, _ = client.request("DELETE", alt_path)
                if alt_status in (200, 204, 404):
                    deleted += 1
                else:
                    print(f"⚠️ Could not delete {name} (HTTP {status}/{alt_status}) — continuing")

        print(f"✅ Cleanup done ({deleted} deleted, {preserved_count} protected items preserved)")

        # 2. Create each unique remote directory once (shallowest first)
        print(f"📁 Creating {len(sorted_dirs)} unique remote directories...")
        for directory in sorted_dirs:
            status, _ = client.request("MKCOL", f"{directory}/")
            if status not in (201, 200, 204, 301, 405):
                print(f"⚠️ MKCOL {directory}/ returned HTTP {status}")

        # 3. Upload files over the persistent Keep-Alive session
        total_files = len(local_files)
        total_bytes = 0
        print(f"🚀 Uploading {total_files} files over Keep-Alive HTTPS...")

        for idx, file_path in enumerate(local_files, start=1):
            rel_path = file_path.relative_to(build_dir).as_posix()
            payload = file_path.read_bytes()
            total_bytes += len(payload)

            uploaded = False
            for attempt in range(1, 4):
                status, _ = client.request("PUT", rel_path, body=payload)
                if status in (200, 201, 204):
                    uploaded = True
                    break
                if status == 409:
                    # Only issue DELETE when WebDAV actually reports a conflict
                    client.request("DELETE", rel_path)
                if attempt < 3:
                    time.sleep(attempt * 1.5)

            if not uploaded:
                print(f"❌ Failed to upload: {rel_path} (last HTTP {status})", file=sys.stderr)
                return 1

            if idx % 25 == 0 or idx == total_files:
                print(f"   📤 Progress: {idx}/{total_files} files ({total_bytes / (1024 * 1024):.2f} MB)")

        elapsed = time.monotonic() - start_time
        print(
            f"🎉 Deployment completed successfully in {elapsed:.1f}s! "
            f"({total_files} files, {total_bytes / (1024 * 1024):.2f} MB, "
            f"{client.reconnect_count} socket reconnects)"
        )
        print("🌐 Live at: https://angolacables.com")
        print("🗺️ Sitemap: https://angolacables.com/sitemap.xml")
        print("🤖 Robots: https://angolacables.com/robots.txt")
        return 0
    finally:
        client.close()


if __name__ == "__main__":
    sys.exit(main())
