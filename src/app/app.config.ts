import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    // Required so HttpClient (injected in ApiService) resolves via DI.
    // withFetch() uses the native Fetch API instead of XHR, which is the
    // current Angular recommendation for standalone apps.
    provideHttpClient(withFetch())
  ]
};
