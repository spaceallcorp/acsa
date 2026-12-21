// src/app/services/auth.service.ts
import { Injectable, inject, signal } from '@angular/core';
import { FirebaseApp } from '@angular/fire/app';
import type { Auth, User } from 'firebase/auth';
import { Observable, from, switchMap } from 'rxjs';
import { Router } from '@angular/router';

type FirebaseAuthModule = typeof import('firebase/auth');

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly firebaseApp = inject(FirebaseApp);
  private readonly router = inject(Router);

  private authContextPromise: Promise<{ mod: FirebaseAuthModule; auth: Auth }> | null = null;
  private listenerAttached = false;

  // Signal para acesso síncrono rápido na UI
  currentUser = signal<User | null>(null);

  // Observable que carrega firebase/auth sob demanda e escuta o estado da sessão
  user$: Observable<User | null> = from(this.ensureAuth()).pipe(
    switchMap(({ mod, auth }) =>
      new Observable<User | null>((subscriber) => {
        const unsubscribe = mod.onAuthStateChanged(
          auth,
          (currentUser) => {
            this.currentUser.set(currentUser);
            subscriber.next(currentUser);
          },
          (err) => subscriber.error(err),
        );
        return () => unsubscribe();
      }),
    ),
  );

  private ensureAuth(): Promise<{ mod: FirebaseAuthModule; auth: Auth }> {
    if (!this.authContextPromise) {
      this.authContextPromise = import('firebase/auth').then((mod) => {
        const auth = mod.getAuth(this.firebaseApp);
        if (!this.listenerAttached) {
          this.listenerAttached = true;
          mod.onAuthStateChanged(auth, (currentUser) => {
            this.currentUser.set(currentUser);
          });
        }
        return { mod, auth };
      });
    }
    return this.authContextPromise;
  }

  /** Login com Email e Password */
  async loginWithEmail(email: string, pass: string): Promise<void> {
    const { mod, auth } = await this.ensureAuth();
    await mod.signInWithEmailAndPassword(auth, email, pass);
    this.router.navigate(['/dashboard']);
  }

  /** Login com Google */
  async loginWithGoogle(): Promise<void> {
    const { mod, auth } = await this.ensureAuth();
    const provider = new mod.GoogleAuthProvider();
    await mod.signInWithPopup(auth, provider);
    this.router.navigate(['/dashboard']);
  }

  /** Terminar Sessão */
  async logout(): Promise<void> {
    const { mod, auth } = await this.ensureAuth();
    await mod.signOut(auth);
    this.router.navigate(['/login']);
  }
}
