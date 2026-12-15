import { Component } from '@angular/core';
import { AdBanner } from '@features/auth/pages/home/components/ad-banner/ad-banner';
import { Cars } from '@features/auth/pages/home/components/cars/cars';
import { Rent } from '@features/auth/pages/home/components/rent/rent';

@Component({
    imports: [Rent, Cars, AdBanner],
    selector: 'app-home',
    templateUrl: './home.html',
})
export class Home {}
