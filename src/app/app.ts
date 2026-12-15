import { Component, computed, inject } from '@angular/core';
import { MatProgressBar } from '@angular/material/progress-bar';
import { Router, RouterOutlet } from '@angular/router';

@Component({
    imports: [MatProgressBar, RouterOutlet],
    selector: 'app-root',
    templateUrl: './app.html',
})
export class App {
    private readonly router = inject(Router);

    protected readonly navigating = computed(() => !!this.router.currentNavigation());
}
