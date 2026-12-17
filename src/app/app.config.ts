import { provideHttpClient, withInterceptors } from '@angular/common/http';
import {
    type ApplicationConfig,
    ErrorHandler,
    inject,
    provideAppInitializer,
    provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
    provideRouter,
    withComponentInputBinding,
    withExperimentalPlatformNavigation,
} from '@angular/router';
import { UserApi } from '@core/apis/user';
import { AppErrorHandler } from '@core/handlers/error';
import { authInterceptor } from '@core/interceptors/auth';
import { loadingInterceptor } from '@core/interceptors/loading';
import { Session } from '@core/services/session';
import { routes } from './app.routes';

const restoreSession = async (): Promise<void> => {
    const userApi = inject(UserApi);
    const session = inject(Session);

    const res = await userApi.refreshToken();
    if (!res.ok) return;

    session.token.set(res.value.accessToken);
};

const platformNavigation = 'navigation' in window ? [withExperimentalPlatformNavigation()] : [];

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        { provide: ErrorHandler, useClass: AppErrorHandler },
        provideRouter(routes, withComponentInputBinding(), ...platformNavigation),
        provideHttpClient(withInterceptors([loadingInterceptor, authInterceptor])),
        provideAppInitializer(restoreSession),
    ],
};
