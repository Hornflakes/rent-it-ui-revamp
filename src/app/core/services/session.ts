import { computed, Service, signal } from '@angular/core';
import type { AccessTokenPayload } from '@core/models/user';

const decodeAccessTokenPayload = (token: string): AccessTokenPayload => {
    const base64 = (token.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(base64)) as AccessTokenPayload;
};

@Service()
export class Session {
    readonly token = signal<string | null>(null);
    readonly isAuth = computed(() => !!this.token());
    readonly user = computed(() => {
        const token = this.token();
        return token ? decodeAccessTokenPayload(token) : null;
    });

    logout(): void {
        this.token.set(null);
    }
}
