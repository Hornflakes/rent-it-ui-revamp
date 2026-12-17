import { Component, inject, input, output } from '@angular/core';
import { OrderApi } from '@core/apis/order';
import type { Car } from '@core/models/car';
import { CarCard } from '@features/auth/components/car-card/car-card';

@Component({
    imports: [CarCard],
    selector: 'app-available-cars',
    templateUrl: './available-cars.html',
})
export class AvailableCars {
    readonly orderId = input.required<string>();
    readonly renting = input(false);
    readonly rent = output<Car>();

    private readonly orderApi = inject(OrderApi);

    protected readonly cars = this.orderApi.getAvailableCars(() => this.orderId());

    reload(): void {
        this.cars.reload();
    }
}
