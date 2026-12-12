import type { Routes } from '@angular/router';
import { authGuard, unauthGuard } from '@core/guards/auth';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('@features/auth/auth.routes').then((m) => m.routes),
        canActivate: [authGuard],
    },
    {
        path: '',
        loadChildren: () => import('@features/unauth/unauth.routes').then((m) => m.routes),
        canActivate: [unauthGuard],
    },
    {
        path: '**',
        redirectTo: '',
    },
];
