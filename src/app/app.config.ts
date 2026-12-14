import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { Lokalizacje } from './lokalizacje';
import { LokalizacjeStub } from './lokalizacje.stub';
import { Pomiary } from './pomiary';
import { PomiaryStub } from './pomiary.stub';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: Lokalizacje, useClass: LokalizacjeStub },
    { provide: Pomiary, useClass: PomiaryStub }
  ]
};