import { Component, input } from '@angular/core';

@Component({
    selector: 'app-unauth-layout',
    templateUrl: './unauth-layout.html',
})
export class UnauthLayout {
    readonly heading = input.required<string>();
}
