import { Routes } from '@angular/router';
import { authGuard, noAuthGuard } from './core/infraestructure/guards/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [noAuthGuard],
    loadComponent: () => import('./views/security/login.component').then(e => e.LoginComponent)
  },
  {
    path: 'product',
    canActivate: [authGuard],
    loadComponent: () => import('./views/products/products.component').then(e => e.ProductsComponent)
  },
  {
    path: 'history-stock',
    canActivate: [authGuard],
    loadComponent: () => import('./views/stock-history/stock-history.component').then(e => e.StockHistoryComponent)
  },
  {
    path: '**',
    redirectTo: 'product'
  }
];
