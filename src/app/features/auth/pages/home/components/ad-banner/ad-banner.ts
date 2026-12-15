import {
    afterNextRender,
    Component,
    DestroyRef,
    inject,
    inputBinding,
    type Type,
    viewChild,
    ViewContainerRef,
} from '@angular/core';
import { CarAd } from '@features/auth/pages/home/components/ad-banner/car-ad/car-ad';

type AdItem = {
    component: Type<unknown>;
    data: unknown;
};

const ads: AdItem[] = [
    { component: CarAd, data: { name: 'Matiz', price: '400 €', image: '/images/matiz.jpg' } },
    { component: CarAd, data: { name: 'Tigaie', price: '2000 €', image: '/images/bmw.jpg' } },
    { component: CarAd, data: { name: 'CLS', price: '40000 €', image: '/images/cls.jpg' } },
];

@Component({
    selector: 'app-ad-banner',
    templateUrl: './ad-banner.html',
})
export class AdBanner {
    private readonly host = viewChild.required('host', { read: ViewContainerRef });

    private index = 0;

    constructor() {
        let interval: ReturnType<typeof setInterval> | undefined;

        afterNextRender(() => {
            this.show();
            interval = setInterval(() => {
                this.index = (this.index + 1) % ads.length;
                this.show();
            }, 3000);
        });

        inject(DestroyRef).onDestroy(() => {
            clearInterval(interval);
        });
    }

    private show(): void {
        const ad = ads[this.index];
        const host = this.host();
        host.clear();
        host.createComponent(ad.component, { bindings: [inputBinding('data', () => ad.data)] });
    }
}
