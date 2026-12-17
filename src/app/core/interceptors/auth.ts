import { HttpErrorResponse, type HttpInterceptorFn, type HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { UserApi } from '@core/apis/user';
import { Session } from '@core/services/session';
import { environment } from '@env/environment';
import { catchError, from, switchMap, throwError } from 'rxjs';

export class SessionExpiredError extends Error {
    constructor() {
        super('Session expired');
        this.name = 'SessionExpiredError';
    }
}

const usersUrl = environment.apiUrl + '/users/';

let refreshing: Promise<string> | null = null;

const refreshOnce = (userApi: UserApi, session: Session, router: Router): Promise<string> => {
    if (refreshing) {
        return refreshing;
    }

    refreshing = userApi
        .refreshToken()
        .then((res) => {
            if (!res.ok) {
                session.logout();
                void router.navigateByUrl('/login');
                throw new SessionExpiredError();
            }

            const t = res.value.accessToken;
            session.token.set(t);
            return t;
        })
        .finally(() => {
            refreshing = null;
        });

    return refreshing;
};

const withBearer = (req: HttpRequest<unknown>, token: string): HttpRequest<unknown> => {
    return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
};

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.url.startsWith(usersUrl)) {
        return next(req);
    }

    const userApi = inject(UserApi);
    const session = inject(Session);
    const router = inject(Router);

    const token = session.token();
    const authReq = token ? withBearer(req, token) : req;

    return next(authReq).pipe(
        catchError((err: unknown) => {
            if (err instanceof HttpErrorResponse && err.status === 401) {
                return from(refreshOnce(userApi, session, router)).pipe(
                    switchMap((newToken) => {
                        return next(withBearer(req, newToken));
                    }),
                );
            }
            return throwError(() => err);
        }),
    );
};
