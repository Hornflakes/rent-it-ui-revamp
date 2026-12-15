import { NgOptimizedImage } from '@angular/common';
import { Component, input } from '@angular/core';

export type CarAdData = {
    name: string;
    price: string;
    image: string;
};

@Component({
    imports: [NgOptimizedImage],
    host: { class: 'block' },
    selector: 'app-car-ad',
    templateUrl: './car-ad.html',
})
export class CarAd {
    readonly data = input.required<CarAdData>();
}
