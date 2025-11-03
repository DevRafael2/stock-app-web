import { AuthService } from './../../domain/services/auth.service';
import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../../../environments/environment";
import { inject } from '@angular/core';

/**
 * Metodo interceptador
 * @param req Request de la petición
 * @param next Next Handler
 */
export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  const authService = inject(AuthService)

  const token = authService.getToken();
  const baseUrl = environment.BASE_URL;

  const modifiedReq = req.clone({
    url: baseUrl + req.url,
    setHeaders: token ? { Authorization: `Bearer ${token}` } : {}
  });

  return next(modifiedReq);
}
