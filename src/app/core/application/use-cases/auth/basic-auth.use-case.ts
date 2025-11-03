import { inject, Injectable } from "@angular/core";
import { UseCase } from "../../../domain/interfaces/use-case";
import { ResponseData } from "../../../domain/models/responses";
import { SignInResponse } from "../../../domain/models/auth/sign-in-response";
import { SignInRequest } from "../../../domain/models/auth/sign-in-request";
import { AUTH_ENDPOINTS } from "../../../util/constants/endpoints/auth-endpoints.constants";
import { UseCoreService } from "../../../domain/services/use-core.service";
import { map } from "rxjs";

/**
 * Handler para iniciar sesión
 */
@Injectable({
  providedIn: 'any'
})
export class BasicAuthHandler implements UseCase<SignInRequest> {
  /**
   * Core service
   */
  readonly useCore = inject(UseCoreService)

  /**
   * Handler para iniciar sesión
   * @param request datos del usuario
   */
  handle(request: SignInRequest): void {
    this.useCore.loadingService.showLoading("Validando usuario...")
    this.useCore.repository.post<ResponseData<SignInResponse>, SignInRequest>(AUTH_ENDPOINTS.BASIC_AUTH, request, {
      withSuccesAlert: true,
      withUnAuthorizeAlert: true,
      withBadRequestAlert: true,
      withNotFoundAlert: true
    })
    .pipe(map(e => {
      this.useCore.authService.isLogginDefined.set(false)
      return e;
    }))
    .subscribe(e => {
      this.useCore.authService.signIn(e.body?.data?.token ?? "")
      this.useCore.router.navigate(['/product']).then(_ => this.useCore.authService.isLogginDefined.set(true))
    });
  }
}
