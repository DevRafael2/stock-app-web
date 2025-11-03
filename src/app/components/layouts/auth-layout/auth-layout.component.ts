import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, OnDestroy, OnInit, signal } from "@angular/core";
import { AuthService } from "../../../core/domain/services/auth.service";
import { IsActiveMatchOptions, NavigationEnd, Router, RouterModule } from "@angular/router";
import { HttpStatusCode } from "@angular/common/http";
import {LoadingHostService} from '../../loading/loading.host.service';
import {DialogComponent} from '../../dialogs/dialog.component';
import { filter, interval, of, single, Subject, switchMap, take, tap, timer, zip } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { OptionSelect, SelectComponent } from "../../form/controls/select/select.component";
import { Repository } from "../../../core/domain/repositories/repository.service";

/**
 * Panel para dividir el sidebar
 */
@Component({
  selector: 'auth-panel-component',
  templateUrl: './auth-layout.component.html',
  styleUrls: [
    './styles/auth-layout.component.css',
    './styles/auth-layout.item.component.css',
    './styles/auth-layout.tooltip.component.css',
    './styles/auth.layout.sub-item.component.css'],
  imports: [RouterModule, DialogComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AuthLayoutComponent implements OnInit {

  private destroyRef = inject(DestroyRef)
  /**
   * tooltip activo
   */
  readonly hoveredItemIndex = signal<number | null>(null)
  /**
   * Subject para manejar estado de tooltips
   */
  readonly hover$ = new Subject<number | null>();
  /**
   * Señal para mostrar modal de cerrado de sesión
   */
  readonly showCloseAlert = signal<Boolean>(false)
  /**
   * Servicio de contexto para otros servicios
   */
  readonly repository = inject(Repository)
  /**
   * Servicio de loading
   */
  readonly loadingService = inject(LoadingHostService)
  /**
   * Servicio de autenticación
   */
  readonly authService = inject(AuthService)
  /**
   * Router
   */
  readonly router = inject(Router)
  /**
   * Modulo activos
   */
  readonly moduleActive = signal<string | null>(null);
  /**
   * Sedes
   */
  readonly headquarters = signal<OptionSelect[]>([])

  /**
   * Intentos de busqueda
   */
  private attemps : number = 0
  /**
   * limite de intentos
   */
  private limitAttemps : number = 15;

  readonly menu = signal<Menu[]>([
    {
      name: 'Productos',
      route: '/product',
      iconKey: 'interests'
    },
    {
      name: 'Historial',
      route: '/history-stock',
      iconKey: 'compare_arrows'
    },
  ])

  /**
   * construye layout
   */
  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
        switchMap((event) => {
          this.attemps = 0;
          return interval(500).pipe(
            filter(() => {
              this.setModuleActive(event);
              this.attemps++;
              return this.moduleActive() != null || this.attemps >= this.limitAttemps;
            }),
            take(1)
          );
        })
      )
      .subscribe();
  }

  /**
   * Metodo para setear un modulo activo
   * @param event Evento del router
   * @returns Retorna un booleano en caso de poder encontrar un modulo
   */
  setModuleActive(event : any) : boolean {
    const moduleActive = this.menu().find(e => event.url.includes(e.route))
    this.moduleActive.set(moduleActive?.name ?? null)
    return this.moduleActive() != null
  }


  /**
   * Ciclo de vida despues de inicializado el componente
   */
  ngOnInit(): void {
    this.hover$
    .pipe(
      switchMap(index => {
        if (index === null) {
          return timer(200).pipe(
            tap(() => this.hoveredItemIndex.set(null))
          );
        } else {
          return of(index).pipe(
            tap(i => this.hoveredItemIndex.set(i))
          );
        }
      }),
      takeUntilDestroyed(this.destroyRef)
    )
    .subscribe()
  }

  /**
   * Metodo para cerrar sesión
   */
  logout() : void {
    this.authService.isLogginDefined.set(false);
    this.authService.logout()
    this.router.navigate(['/login']).then(() => {
      this.authService.isLogginDefined.set(true);
    })
  }

}

export interface Menu {
  name: string,
  route: string,
  iconKey : string
}
