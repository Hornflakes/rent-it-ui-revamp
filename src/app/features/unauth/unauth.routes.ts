import type { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => import('@features/unauth/pages/login/login').then((m) => m.Login),
    },
    {
        path: 'register',
        loadComponent: () =>
            import('@features/unauth/pages/register/register').then((m) => m.Register),
    },
];
