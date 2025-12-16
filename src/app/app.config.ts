import { ApplicationConfig, provideExperimentalZonelessChangeDetection, importProvidersFrom} from '@angular/core';
import { provideRouter } from '@angular/router';
import { AppMqttModule } from './mqtt.module';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideHttpClient(),
    importProvidersFrom(AppMqttModule),
    provideRouter(routes)
  ]
};
