import { Component, type ElementRef, inject, viewChild } from '@angular/core';
import { CarApi } from '@core/apis/car';
import { CarCard } from '@features/auth/components/car-card/car-card';
import { ResourceError } from '@shared/components/resource-error/resource-error';

@Component({
    imports: [CarCard, ResourceError],
    selector: 'app-cars',
    templateUrl: './cars.html',
})
export class Cars {
    private readonly carApi = inject(CarApi);

    private readonly slider = viewChild.required<ElementRef<HTMLDivElement>>('slider');

    protected readonly cars = this.carApi.all;

    private dragging = false;
    private startX = 0;
    private startScrollLeft = 0;

    protected startDrag(e: MouseEvent): void {
        this.dragging = true;
        this.startX = e.pageX;
        this.startScrollLeft = this.slider().nativeElement.scrollLeft;
    }

    protected drag(e: MouseEvent): void {
        if (!this.dragging) {
            return;
        }

        e.preventDefault();
        this.slider().nativeElement.scrollLeft = this.startScrollLeft - (e.pageX - this.startX);
    }

    protected stopDrag(): void {
        this.dragging = false;
    }
}
