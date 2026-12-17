import { Service, signal } from '@angular/core';

@Service()
export class ErrorToast {
    private timer: ReturnType<typeof setTimeout> | undefined;

    private readonly _shown = signal(false);
    readonly shown = this._shown.asReadonly();

    show(): void {
        clearTimeout(this.timer);
        this._shown.set(true);
        this.timer = setTimeout(() => {
            this._shown.set(false);
        }, 6000);
    }

    hide(): void {
        clearTimeout(this.timer);
        this._shown.set(false);
    }
}
