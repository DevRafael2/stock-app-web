import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthLayoutComponent } from './components/layouts/auth-layout/auth-layout.component';
import { LoadingComponent } from './components/loading/loading.component';
import { ToastComponent } from './components/toast/toast.component';
import { AuthService } from './core/domain/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [RouterOutlet, LoadingComponent, AuthLayoutComponent, ToastComponent],
})
export class App {
  protected readonly title = signal('stock-app');
  /**
   * servicio de autenticación
   */
  readonly authService = inject(AuthService)
  /**
   * Router
   */
  readonly router = inject(Router)

  isLoggingOut = false;
}
