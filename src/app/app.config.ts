import { ApplicationConfig, inject, provideAppInitializer, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { HttpClient, provideHttpClient, withFetch } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { provideAuth } from '@angular/fire/auth';
import { getAuth } from 'firebase/auth';
import { TranslateLoader, TranslateService, provideTranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { catchError, firstValueFrom, of } from 'rxjs';
import { routes } from './app.routes';
import { environment } from '../environments/environment';
import {
  buildFallbackFirebaseConfig,
  hasValidFirebaseConfig,
  resolveFirebaseConfig,
} from './services/firebase-config.helper';

const httpLoaderFactory = (http: HttpClient): TranslateHttpLoader =>
  new TranslateHttpLoader(http, './i18n/', '.json');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true, runCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled',
      }),
      withViewTransitions({ skipInitialTransition: true }),
    ),
    provideHttpClient(withFetch()),
    provideTranslateService({
      defaultLanguage: 'pt',
      loader: {
        provide: TranslateLoader,
        useFactory: httpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    provideAppInitializer(() => {
      const translate = inject(TranslateService);
      translate.addLangs(['pt', 'en', 'fr']);
      translate.setDefaultLang('pt');
      return firstValueFrom(translate.use('pt').pipe(catchError(() => of(null))));
    }),
    provideFirebaseApp(() => {
      const config = resolveFirebaseConfig((environment as any).fbPayload ?? (environment as any).firebase);
      if (!hasValidFirebaseConfig(config)) {
        console.warn('Firebase configuration is missing (expected in local production builds without injected secrets).');
        return initializeApp(buildFallbackFirebaseConfig());
      }
      return initializeApp(config);
    }),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
  ],
};
