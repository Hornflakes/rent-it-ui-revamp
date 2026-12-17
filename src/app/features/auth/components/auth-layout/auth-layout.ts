import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { UserApi } from '@core/apis/user';
import { Session } from '@core/services/session';

@Component({
    imports: [RouterOutlet, RouterLink, RouterLinkActive],
    selector: 'app-auth-layout',
    templateUrl: './auth-layout.html',
})
export class AuthLayout {
    private readonly session = inject(Session);
    private readonly userApi = inject(UserApi);
    private readonly router = inject(Router);

    protected readonly loggingOut = signal(false);

    protected async logout(): Promise<void> {
        this.loggingOut.set(true);
        try {
            this.session.logout();
            await this.userApi.logout();
            await this.router.navigateByUrl('/login');
        } finally {
            this.loggingOut.set(false);
        }
    }
}
