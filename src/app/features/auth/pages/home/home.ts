import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { environment } from '@env/environment';

@Component({
    imports: [],
    selector: 'app-home',
    templateUrl: './home.html',
})
export class Home {
    private readonly http = inject(HttpClient);

    constructor() {
        this.fetchCars();
    }

    protected fetchCars(): void {
        this.http.get<unknown[]>(`${environment.apiUrl}/cars`).subscribe({
            next: (cars) => console.log('cars', cars.length),
            error: (err: unknown) => console.error('cars failed', err),
        });
    }
}
