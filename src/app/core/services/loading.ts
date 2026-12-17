import { Service, signal } from '@angular/core';

@Service()
export class Loading {
    private pendingReqs = 0;
    private timer: ReturnType<typeof setTimeout> | undefined;

    private readonly _shown = signal(false);
    readonly shown = this._shown.asReadonly();

    start(): void {
        this.pendingReqs++;
        if (this.pendingReqs === 1) {
            this.timer = setTimeout(() => {
                this._shown.set(true);
            }, 1000);
        }
    }

    stop(): void {
        this.pendingReqs--;
        if (this.pendingReqs === 0) {
            clearTimeout(this.timer);
            this._shown.set(false);
        }
    }
}
