import { inject } from '@angular/core';
import type { Routes } from '@angular/router';
import { Session } from '@core/services/session';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('@features/auth/auth.routes').then((m) => m.routes),
        canMatch: [() => inject(Session).isAuth()],
    },
    {
        path: '',
        loadChildren: () => import('@features/unauth/unauth.routes').then((m) => m.routes),
        canMatch: [() => !inject(Session).isAuth()],
    },
    {
        path: '**',
        redirectTo: () => {
            return inject(Session).isAuth() ? '/home' : '/login';
        },
    },
];
