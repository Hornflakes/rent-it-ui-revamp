import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import type { Car } from '@core/models/car';

const carImages: Readonly<Partial<Record<string, string>>> = {
    'Volkswagen Polo': '/images/polo.jpg',
    'Skoda Octavia': '/images/skoda.jpg',
    'Mercedes GLE': '/images/gle.jpg',
};

@Component({
    imports: [CurrencyPipe, NgOptimizedImage],
    selector: 'app-car-card',
    templateUrl: './car-card.html',
    host: {
        class: 'flex flex-col rounded-lg bg-white',
    },
})
export class CarCard {
    readonly car = input.required<Car>();
    readonly priority = input(false);

    protected readonly image = computed(() => {
        return carImages[this.car().name];
    });
}
