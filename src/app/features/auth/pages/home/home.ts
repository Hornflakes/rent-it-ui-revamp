import { Component } from '@angular/core';
import { Cars } from '@features/auth/pages/home/components/cars/cars';
import { Rent } from '@features/auth/pages/home/components/rent/rent';

@Component({
    imports: [Rent, Cars],
    selector: 'app-home',
    templateUrl: './home.html',
})
export class Home {}
