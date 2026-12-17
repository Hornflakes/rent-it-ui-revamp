import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { CarApi } from '@core/apis/car';
import { OrderApi } from '@core/apis/order';
import type { Order } from '@core/models/order';
import { Session } from '@core/services/session';
import { ResourceError } from '@shared/components/resource-error/resource-error';

const toLocalTime = (isoDate: string, time: string): number => {
    return new Date(`${isoDate.slice(0, 10)}T${time}`).getTime();
};

const pickAt = (order: Order): number => {
    return toLocalTime(order.pickDate, order.pickTime);
};

const leaveAt = (order: Order): number => {
    return toLocalTime(order.leaveDate, order.leaveTime);
};

@Component({
    imports: [DatePipe, ResourceError],
    selector: 'app-account',
    templateUrl: './account.html',
})
export class Account {
    private readonly session = inject(Session);
    private readonly orderApi = inject(OrderApi);
    private readonly carApi = inject(CarApi);

    private readonly now = Date.now();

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
                    .filter((order) => leaveAt(order) > this.now)
                    .sort((a, b) => pickAt(a) - pickAt(b)),
            },
            {
                title: 'Inchirieri anterioare',
                orders: booked
                    .filter((order) => leaveAt(order) <= this.now)
                    .sort((a, b) => pickAt(b) - pickAt(a)),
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

    protected readonly loadFailed = computed(() => {
        return !!this.orders.error() || !!this.carApi.all.error();
    });
    protected readonly reloading = computed(() => {
        return this.orders.isLoading() || this.carApi.all.isLoading();
    });

    protected reload(): void {
        if (this.orders.error()) {
            this.orders.reload();
        }
        if (this.carApi.all.error()) {
            this.carApi.all.reload();
        }
    }

    protected readonly cancelling = signal<ReadonlySet<string>>(new Set());

    protected canCancel(order: Order): boolean {
        return pickAt(order) > this.now;
    }

    protected async cancel(order: Order): Promise<void> {
        this.cancelling.update((ids) => new Set(ids).add(order._id));
        try {
            await this.orderApi.delete(order._id);
            this.orders.value.update((orders) => {
                return orders.filter((o) => o._id !== order._id);
            });
        } finally {
            this.cancelling.update((ids) => {
                const next = new Set(ids);
                next.delete(order._id);
                return next;
            });
        }
    }
}
