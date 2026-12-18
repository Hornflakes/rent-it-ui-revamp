import { NgComponentOutlet } from '@angular/common';
import { Component, computed, DestroyRef, inject, signal, type Type } from '@angular/core';
import { CarAd } from '@features/auth/pages/home/components/ad-banner/car-ad/car-ad';

type AdItem = {
    component: Type<unknown>;
    data: unknown;
};

const ads: AdItem[] = [
    { component: CarAd, data: { name: 'Matiz', price: 400, image: '/images/matiz.jpg' } },
    { component: CarAd, data: { name: 'Tigaie', price: 2000, image: '/images/bmw.jpg' } },
    { component: CarAd, data: { name: 'CLS', price: 40000, image: '/images/cls.jpg' } },
];

@Component({
    imports: [NgComponentOutlet],
    selector: 'app-ad-banner',
    templateUrl: './ad-banner.html',
})
export class AdBanner {
    private readonly index = signal(0);
    protected readonly ad = computed(() => ads[this.index()]);

    protected hovered = false;

    constructor() {
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

        const interval = setInterval(() => {
            if (this.hovered || reducedMotion.matches) {
                return;
            }

            this.index.update((i) => (i + 1) % ads.length);
        }, 3000);

        inject(DestroyRef).onDestroy(() => {
            clearInterval(interval);
        });
    }
}
