import { Repository } from './../repositories/repository.service';
import { ToastHostService } from './../../../components/toast/toast.host.service';
import { inject, Injectable, signal } from "@angular/core";
import { Router } from "@angular/router";
import { LoadingHostService } from '../../../components/loading/loading.host.service';
import { AuthService } from './auth.service';

/**
 * Contexto de servicios comunes en toda la aplicación
 */
@Injectable({
  providedIn: 'root'
})
export class UseCoreService {

  /**
   * Router
   */
  router = inject(Router)
  /**
   *
   */
  toastService = inject(ToastHostService)
  /**
   * Servicio de loading
   */
  loadingService = inject(LoadingHostService)
  /**
   * Repositorio http
   */
  repository = inject(Repository)
  /**
   * Servicio de autenticación
   */
  authService = inject(AuthService)
}
