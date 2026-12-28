import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MenuComponent } from '../../layout/menu/menu.component';
import { RodapeComponent } from '../../layout/rodape/rodape.component';
import {
  DEFAULT_THREAT_REPORT_URLS,
  ThreatReportLang,
} from '../../layout/threat-report-popup/threat-report-popup.component';

export interface ReportKeyMetric {
  readonly id: string;
  readonly valueKey: string;
  readonly labelKey: string;
  readonly sourceKey: string;
}

export interface ReportTeaserChapter {
  readonly number: string;
  readonly titleKey: string;
  readonly summaryKey: string;
}

@Component({
  selector: 'app-security-report',
  standalone: true,
  imports: [RouterLink, TranslatePipe, MenuComponent, RodapeComponent],
  templateUrl: './security-report.component.html',
  styleUrl: './security-report.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityReportComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);

  readonly reportUrls = DEFAULT_THREAT_REPORT_URLS;
  readonly downloadFilenames: Record<ThreatReportLang, string> = {
    pt: 'Relatorio_CiberSeguranca_Africa_Ataques_DDoS_2026.pdf',
    en: 'Cybersecurity_Report_Africa_DDoS_Attacks_2026.pdf',
  };

  readonly keyMetrics: readonly ReportKeyMetric[] = [
    {
      id: 'markets',
      valueKey: 'securityReport.metrics.m1.value',
      labelKey: 'securityReport.metrics.m1.label',
      sourceKey: 'securityReport.metrics.m1.source',
    },
    {
      id: 'vectors',
      valueKey: 'securityReport.metrics.m2.value',
      labelKey: 'securityReport.metrics.m2.label',
      sourceKey: 'securityReport.metrics.m2.source',
    },
    {
      id: 'monitoring',
      valueKey: 'securityReport.metrics.m3.value',
      labelKey: 'securityReport.metrics.m3.label',
      sourceKey: 'securityReport.metrics.m3.source',
    },
  ];

  readonly chapters: readonly ReportTeaserChapter[] = [
    {
      number: '01',
      titleKey: 'securityReport.chapters.c1.title',
      summaryKey: 'securityReport.chapters.c1.summary',
    },
    {
      number: '02',
      titleKey: 'securityReport.chapters.c2.title',
      summaryKey: 'securityReport.chapters.c2.summary',
    },
    {
      number: '03',
      titleKey: 'securityReport.chapters.c3.title',
      summaryKey: 'securityReport.chapters.c3.summary',
    },
    {
      number: '04',
      titleKey: 'securityReport.chapters.c4.title',
      summaryKey: 'securityReport.chapters.c4.summary',
    },
  ];

  ngOnInit(): void {
    this.trackEvent('threat_report_page_view', {
      page: '/security/report',
    });
  }

  trackDownload(lang: ThreatReportLang, source: 'hero' | 'final_cta'): void {
    this.trackEvent('threat_report_download', {
      lang,
      source,
      page: '/security/report',
    });
  }

  private trackEvent(eventName: string, params: Record<string, unknown>): void {
    if (isPlatformBrowser(this.platformId) && typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }
}
