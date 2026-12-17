import { Component, input, output } from '@angular/core';

@Component({
    imports: [],
    selector: 'app-resource-error',
    templateUrl: './resource-error.html',
    host: {
        role: 'alert',
        class: 'flex flex-wrap items-center justify-between gap-4 rounded border border-[#f5c2c7] bg-[#f8d7da] p-4 text-xl/normal text-[#842029]',
    },
})
export class ResourceError {
    readonly message = input.required<string>();
    readonly retrying = input(false);
    readonly retry = output();
}
