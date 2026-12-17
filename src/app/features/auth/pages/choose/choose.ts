import {
    Component,
    computed,
    inject,
    input,
    type OnDestroy,
    signal,
    viewChild,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OrderApi } from '@core/apis/order';
import type { Car } from '@core/models/car';
import { AvailableCars } from '@features/auth/pages/choose/components/available-cars/available-cars';
import { ErrorDialog } from '@shared/components/error-dialog/error-dialog';
import { ResourceError } from '@shared/components/resource-error/resource-error';

@Component({
    imports: [AvailableCars, ErrorDialog, ResourceError, RouterLink],
    selector: 'app-choose',
    templateUrl: './choose.html',
})
export class Choose implements OnDestroy {
    readonly id = input.required<string>();

    private readonly orderApi = inject(OrderApi);
    private readonly router = inject(Router);

    private readonly missingDialog = viewChild.required<ErrorDialog>('missingDialog');
    private readonly takenDialog = viewChild.required<ErrorDialog>('takenDialog');
    private readonly availableCars = viewChild(AvailableCars);

    protected readonly orders = this.orderApi.getAll();
    protected readonly order = computed(() => {
        if (!this.orders.hasValue()) {
            return undefined;
        }
        return this.orders.value().find((order) => order._id === this.id());
    });

    protected readonly renting = signal(false);

    ngOnDestroy(): void {
        const order = this.order();
        if (!order || order.carId) {
            return;
        }

        this.orderApi.delete(order._id, { silent: true }).catch(() => undefined);
    }

    protected async rent(car: Car): Promise<void> {
        const order = this.order();
        if (!order) {
            return;
        }

        this.renting.set(true);
        try {
            const res = await this.orderApi.update({ _id: order._id, carId: car._id });

            if (!res.ok) {
                if (res.error.status === 409) {
                    this.takenDialog().showModal();
                    this.availableCars()?.reload();
                } else {
                    this.missingDialog().showModal();
                    this.orders.reload();
                }
                return;
            }

            const rented = res.value;
            this.orders.value.update((orders) => {
                return orders.map((o) => {
                    return o._id === rented._id ? rented : o;
                });
            });
            await this.router.navigateByUrl('/home');
        } finally {
            this.renting.set(false);
        }
    }
}
