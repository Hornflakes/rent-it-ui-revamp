import { HttpContextToken, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Loading } from '@core/services/loading';
import { finalize } from 'rxjs';

export const SILENT = new HttpContextToken<boolean>(() => false);

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
    if (req.context.get(SILENT)) {
        return next(req);
    }

    const loading = inject(Loading);
    loading.start();

    return next(req).pipe(
        finalize(() => {
            loading.stop();
        }),
    );
};
