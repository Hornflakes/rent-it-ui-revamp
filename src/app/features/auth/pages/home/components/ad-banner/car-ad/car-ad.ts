import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';

export type CarAdData = {
    name: string;
    price: number;
    image: string;
};

@Component({
    imports: [CurrencyPipe, NgOptimizedImage],
    host: { class: 'block' },
    selector: 'app-car-ad',
    templateUrl: './car-ad.html',
})
export class CarAd {
    readonly data = input.required<CarAdData>();
}
