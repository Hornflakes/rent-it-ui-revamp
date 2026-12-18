import type { Routes } from '@angular/router';
import { AuthLayout } from '@features/auth/components/auth-layout/auth-layout';
import { About } from '@features/auth/pages/about/about';
import { Account } from '@features/auth/pages/account/account';
import { Choose } from '@features/auth/pages/choose/choose';
import { Contact } from '@features/auth/pages/contact/contact';

export const routes: Routes = [
    {
        path: '',
        component: AuthLayout,
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            {
                path: 'home',
                loadComponent: () => import('@features/auth/pages/home/home').then((m) => m.Home),
            },
            { path: 'choose/:id', component: Choose },
            { path: 'about', component: About },
            { path: 'contact', component: Contact },
            { path: 'account', component: Account },
        ],
    },
];
