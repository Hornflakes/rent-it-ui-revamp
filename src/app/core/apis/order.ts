import { HttpClient, HttpContext, httpResource, type HttpResourceRef } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { type Result, toResult } from '@core/apis/result';
import { SILENT } from '@core/interceptors/loading';
import type { Car } from '@core/models/car';
import type { CreateOrderBody, Order, UpdateOrderBody } from '@core/models/order';
import { environment } from '@env/environment';

@Service()
export class OrderApi {
    private readonly http = inject(HttpClient);

    private readonly url = `${environment.apiUrl}/orders`;

    getAll(): HttpResourceRef<Order[]> {
        return httpResource<Order[]>(
            () => ({
                url: this.url,
            }),
            {
                defaultValue: [],
            },
        );
    }

    getAvailableCars(id: () => string): HttpResourceRef<Car[]> {
        return httpResource<Car[]>(
            () => ({
                url: `${this.url}/${id()}/available-cars`,
            }),
            {
                defaultValue: [],
            },
        );
    }

    create(body: CreateOrderBody): Promise<Result<Order>> {
        return toResult(this.http.post<Order>(this.url, body));
    }

    update(body: UpdateOrderBody): Promise<Result<Order>> {
        return toResult(this.http.patch<Order>(this.url, body), [404, 409]);
    }

    delete(id: string, { silent = false }: { silent?: boolean } = {}): Promise<Result<void>> {
        return toResult(
            this.http.delete<void>(this.url, {
                body: {
                    _id: id,
                },
                context: new HttpContext().set(SILENT, silent),
            }),
            [404],
        );
    }
}
