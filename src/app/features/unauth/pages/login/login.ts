import { Component, inject, signal, viewChild } from '@angular/core';
import {
    type FieldTree,
    form,
    FormField,
    FormRoot,
    required,
    schema,
    type TreeValidationResult,
} from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { UserApi } from '@core/apis/user';
import type { LoginBody } from '@core/models/user';
import { Session } from '@core/services/session';
import { ErrorDialog } from '@features/unauth/components/error-dialog/error-dialog';
import { UnauthLayout } from '@features/unauth/components/unauth-layout/unauth-layout';

type Model = LoginBody;

const initialModel: Readonly<Model> = {
    username: '',
    password: '',
};

const rules = schema<Model>((path) => {
    required(path.username, { message: 'Baga numele' });
    required(path.password, { message: 'Baga parola' });
});

@Component({
    imports: [UnauthLayout, FormField, FormRoot, RouterLink, ErrorDialog],
    selector: 'app-login',
    templateUrl: './login.html',
})
export class Login {
    private readonly userApi = inject(UserApi);
    private readonly session = inject(Session);
    private readonly router = inject(Router);

    private readonly errorDialog = viewChild.required(ErrorDialog);

    private readonly model = signal<Model>(initialModel);
    protected readonly submitted = signal(false);
    protected readonly form = form(this.model, rules, {
        submission: {
            action: (f) => this.submit(f),
            onInvalid: () => this.submitted.set(true),
        },
    });

    private async submit(f: FieldTree<Model>): Promise<TreeValidationResult> {
        const body = f().value();
        const res = await this.userApi.login(body);

        if (!res.ok) {
            this.form().reset(initialModel);
            this.errorDialog().showModal();
            return;
        }

        this.session.token.set(res.value.accessToken);
        await this.router.navigateByUrl('/');
    }
}
