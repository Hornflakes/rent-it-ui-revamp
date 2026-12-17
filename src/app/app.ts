import { Component, computed, inject } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router, RouterOutlet } from '@angular/router';
import { ErrorToast } from '@core/services/error-toast';
import { Loading } from '@core/services/loading';

@Component({
    imports: [MatProgressBar, MatProgressSpinner, RouterOutlet],
    selector: 'app-root',
    templateUrl: './app.html',
})
export class App {
    private readonly router = inject(Router);

    protected readonly navigating = computed(() => !!this.router.currentNavigation());
    protected readonly loading = inject(Loading);
    protected readonly errorToast = inject(ErrorToast);
}
