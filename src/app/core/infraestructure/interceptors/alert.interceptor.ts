import { HttpEvent, HttpHandlerFn, HttpRequest, HttpResponse } from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, Observable, switchMap, tap, throwError } from "rxjs";
import { ToastHostService } from "../../../components/toast/toast.host.service";
import { LoadingHostService } from "../../../components/loading/loading.host.service";

/**
 * Metodo interceptador
 * @param req Request de la petición
 * @param next Next Handler
 */
export function alertInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const alertBadRequest = req.headers.get('alert-bad-request') === 'true';
  const alertForbidden = req.headers.get('alert-forbidden') === 'true';
  const alertSuccess = req.headers.get('alert-success') === 'true';
  const toastService = inject(ToastHostService)
  const loadingComponent = inject(LoadingHostService)
  return next(req).pipe(
    catchError((error => {
      if (alertBadRequest && error.status === 400) {
        toastService.addToastMessage({
          message: error.error.message ?? 'Ocurrió un error en la petición',
          type: 'info',
          time:4000
        });
      }
      else if(alertForbidden && error.status === 403) {
        toastService.addToastMessage({
          message: 'No posee permisos para realizar esta solicitud',
          type: 'info',
          time:4000
        });
      }
      else if(error.status === 401) {
        toastService.addToastMessage({
          message: error.error.message ?? 'Usuario no autenticado, inicie sesión en la aplicación por favor',
          type: 'error',
          time:4000
        });
      }
      else if(error.status === 404) {
        toastService.addToastMessage({
          message: error.error.message,
          type: 'warning',
          time:4000
        });
      }
      else if(error.status === 500) {
        toastService.addToastMessage({
          message: error.error.message,
          type: 'error',
          time:4000
        });
      }

      if(loadingComponent.show())
        loadingComponent.hideLoading();
      return throwError(() => error);
    })),
    tap(event => {
      if(event instanceof HttpResponse && alertSuccess) {
        toastService.addToastMessage({
          message: (event as HttpResponse<any>).body.message,
          type: 'success',
          time:4000
        });
        if(loadingComponent.show())
        loadingComponent.hideLoading();
      }
    })
  );
}
