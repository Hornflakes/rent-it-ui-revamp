import { Component, inject, signal } from '@angular/core';
import {
    type FieldTree,
    form,
    FormField,
    FormRoot,
    readonly,
    schema,
    type TreeValidationResult,
    validate,
} from '@angular/forms/signals';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepicker, MatDatepickerInput } from '@angular/material/datepicker';
import { Router } from '@angular/router';
import { OrderApi } from '@core/apis/order';
import type { CreateOrderBody } from '@core/models/order';

const startOfDay = (days = 0): Date => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return date;
};

const atTime = (date: Date, time: string): Date => {
    const [hours = 0, minutes = 0] = time.split(':').map(Number);
    const dateTime = new Date(date);
    dateTime.setHours(hours, minutes, 0, 0);
    return dateTime;
};

const buildTimes = (): readonly string[] => {
    const opts: string[] = [];
    for (let minutes = 6 * 60; minutes <= 21 * 60 + 30; minutes += 30) {
        const hours = String(Math.floor(minutes / 60)).padStart(2, '0');
        const mins = String(minutes % 60).padStart(2, '0');
        opts.push(`${hours}:${mins}`);
    }
    return opts;
};

const toDateString = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

type Model = Omit<CreateOrderBody, 'pickDate' | 'leaveDate' | 'description'> & {
    pickDate: Date;
    leaveDate: Date;
};

const initialModel = (): Model => {
    return {
        pickLocation: 'Iosia',
        pickTime: '08:00',
        pickDate: startOfDay(),
        leaveLocation: 'Iosia',
        leaveTime: '21:00',
        leaveDate: startOfDay(1),
    };
};

const rules = schema<Model>((path) => {
    readonly(path.pickDate);
    readonly(path.leaveDate);

    validate(path.pickTime, (ctx) =>
        atTime(ctx.valueOf(path.pickDate), ctx.value()) > new Date()
            ? undefined
            : { kind: 'pickInPast', message: 'Ora preluarii a trecut' },
    );
    validate(path.leaveTime, (ctx) =>
        atTime(ctx.valueOf(path.leaveDate), ctx.value()) >
        atTime(ctx.valueOf(path.pickDate), ctx.valueOf(path.pickTime))
            ? undefined
            : { kind: 'leaveBeforePick', message: 'Predarea trebuie sa fie dupa preluare' },
    );
});

@Component({
    imports: [FormField, FormRoot, MatDatepicker, MatDatepickerInput],
    providers: [
        provideNativeDateAdapter(),
        {
            provide: MAT_DATE_LOCALE,
            useValue: 'ro-RO',
        },
    ],
    selector: 'app-rent',
    templateUrl: './rent.html',
})
export class Rent {
    private readonly orderApi = inject(OrderApi);
    private readonly router = inject(Router);

    protected readonly locations: readonly string[] = ['Iosia', 'Nufaru', 'Rogerius', 'Velenta'];
    protected readonly times = buildTimes();
    protected readonly today = startOfDay();

    private readonly model = signal<Model>(initialModel());
    protected readonly submitted = signal(false);
    protected readonly form = form(this.model, rules, {
        submission: {
            action: (f) => this.submit(f),
            onInvalid: () => this.submitted.set(true),
        },
    });

    private async submit(f: FieldTree<Model>): Promise<TreeValidationResult> {
        const { pickDate, leaveDate, ...rest } = f().value();
        const res = await this.orderApi.create({
            ...rest,
            pickDate: toDateString(pickDate),
            leaveDate: toDateString(leaveDate),
        });

        if (!res.ok) {
            return;
        }

        await this.router.navigate(['/choose', res.value._id]);
    }

    protected adjustLeaveDate(): void {
        const pickDate = this.form.pickDate().value();
        if (this.form.leaveDate().value() >= pickDate) {
            return;
        }

        const leaveDate = new Date(pickDate);
        leaveDate.setDate(leaveDate.getDate() + 1);
        this.form.leaveDate().value.set(leaveDate);
    }
}
