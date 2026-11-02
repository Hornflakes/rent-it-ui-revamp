import { computed, Service, signal } from '@angular/core';

@Service()
export class Session {
    readonly token = signal<string | null>(null);
    readonly isAuth = computed(() => !!this.token());

    logout(): void {
        this.token.set(null);
    }
}
