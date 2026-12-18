import type { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    {
        path: 'login',
        title: 'Login | rent.it',
        loadComponent: () => import('@features/unauth/pages/login/login').then((m) => m.Login),
    },
    {
        path: 'register',
        title: 'Creeaza cont | rent.it',
        loadComponent: () =>
            import('@features/unauth/pages/register/register').then((m) => m.Register),
    },
];
