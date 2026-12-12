import { Component } from '@angular/core';
import { Cars } from '@features/auth/pages/home/components/cars/cars';

@Component({
    imports: [Cars],
    selector: 'app-home',
    templateUrl: './home.html',
})
export class Home {}
