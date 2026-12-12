import { httpResource } from '@angular/common/http';
import { Service } from '@angular/core';
import type { Car } from '@core/models/car';
import { environment } from '@env/environment';

@Service()
export class CarApi {
    private readonly url = `${environment.apiUrl}/cars`;

    readonly cars = httpResource<Car[]>(
        () => ({
            url: this.url,
        }),
        {
            defaultValue: [],
        },
    );
}
