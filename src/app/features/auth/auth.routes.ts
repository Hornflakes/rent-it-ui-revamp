import type { Routes } from '@angular/router';
import { AuthLayout } from '@features/auth/components/auth-layout/auth-layout';

export const routes: Routes = [
    {
        path: '',
        component: AuthLayout,
        // small pages (about, contact, account, choose) could use `component` instead of `loadComponent` to skip a round trip
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            {
                path: 'home',
                loadComponent: () => import('@features/auth/pages/home/home').then((m) => m.Home),
            },
            {
                path: 'choose/:id',
                loadComponent: () =>
                    import('@features/auth/pages/choose/choose').then((m) => m.Choose),
            },
            {
                path: 'about',
                loadComponent: () =>
                    import('@features/auth/pages/about/about').then((m) => m.About),
            },
            {
                path: 'contact',
                loadComponent: () =>
                    import('@features/auth/pages/contact/contact').then((m) => m.Contact),
            },
            {
                path: 'account',
                loadComponent: () =>
                    import('@features/auth/pages/account/account').then((m) => m.Account),
            },
        ],
    },
];
