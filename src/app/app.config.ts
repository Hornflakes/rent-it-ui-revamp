import { registerLocaleData } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import localeRo from '@angular/common/locales/ro';
import {
    type ApplicationConfig,
    ErrorHandler,
    inject,
    LOCALE_ID,
    provideAppInitializer,
    provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
    provideRouter,
    type ViewTransitionInfo,
    withComponentInputBinding,
    withExperimentalPlatformNavigation,
    withViewTransitions,
} from '@angular/router';
import { UserApi } from '@core/apis/user';
import { AppErrorHandler } from '@core/handlers/error';
import { authInterceptor } from '@core/interceptors/auth';
import { loadingInterceptor } from '@core/interceptors/loading';
import { Session } from '@core/services/session';
import { routes } from './app.routes';

registerLocaleData(localeRo);

const skipForReducedMotion = ({ transition }: ViewTransitionInfo): void => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        transition.skipTransition();
    }
};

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
        { provide: LOCALE_ID, useValue: 'ro' },
        provideRouter(
            routes,
            withComponentInputBinding(),
            withViewTransitions({
                skipInitialTransition: true,
                onViewTransitionCreated: skipForReducedMotion,
            }),
            ...platformNavigation,
        ),
        provideHttpClient(withInterceptors([loadingInterceptor, authInterceptor])),
        provideAppInitializer(restoreSession),
    ],
};
