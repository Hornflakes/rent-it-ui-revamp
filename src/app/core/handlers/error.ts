import { ErrorHandler, inject, Service } from '@angular/core';
import { SessionExpiredError } from '@core/interceptors/auth';
import { ErrorToast } from '@core/services/error-toast';

@Service({ autoProvided: false })
export class AppErrorHandler extends ErrorHandler {
    private readonly errorToast = inject(ErrorToast);

    override handleError(error: unknown): void {
        super.handleError(error);

        if (error instanceof SessionExpiredError) {
            return;
        }

        this.errorToast.show();
    }
}
