import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { CarApi } from '@core/apis/car';
import { OrderApi } from '@core/apis/order';
import type { Order } from '@core/models/order';
import { Session } from '@core/services/session';
import { toDateString } from '@utils/date';

const dayOf = (isoDate: string): string => {
    return isoDate.slice(0, 10);
};

@Component({
    imports: [DatePipe],
    selector: 'app-account',
    templateUrl: './account.html',
})
export class Account {
    private readonly session = inject(Session);
    private readonly orderApi = inject(OrderApi);
    private readonly carApi = inject(CarApi);

    private readonly today = toDateString(new Date());

    protected readonly username = computed(() => this.session.user()?.username ?? '');

    private readonly orders = this.orderApi.getAll();
    private readonly booked = computed(() => {
        if (!this.orders.hasValue()) {
            return [];
        }

        return this.orders.value().filter((order) => order.carId);
    });

    protected readonly sections = computed(() => {
        const booked = this.booked();
        return [
            {
                title: 'Inchirieri curente',
                orders: booked
                    .filter((order) => dayOf(order.leaveDate) >= this.today)
                    .sort((a, b) => a.pickDate.localeCompare(b.pickDate)),
            },
            {
                title: 'Inchirieri anterioare',
                orders: booked
                    .filter((order) => dayOf(order.leaveDate) < this.today)
                    .sort((a, b) => b.pickDate.localeCompare(a.pickDate)),
            },
        ];
    });

    private readonly carNames = computed(() => {
        const cars = this.carApi.all.hasValue() ? this.carApi.all.value() : [];
        return new Map(cars.map((car) => [car._id, car.name]));
    });

    protected carName(order: Order): string {
        return this.carNames().get(order.carId ?? '') ?? '';
    }

    protected canCancel(order: Order): boolean {
        return dayOf(order.pickDate) >= this.today;
    }

    protected async cancel(order: Order): Promise<void> {
        await this.orderApi.delete(order._id);
        this.orders.value.update((orders) => {
            return orders.filter((o) => o._id !== order._id);
        });
    }
}
