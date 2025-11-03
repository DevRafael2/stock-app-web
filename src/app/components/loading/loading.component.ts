import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LoadingHostService } from "./loading.host.service";

/**
 * Componente para mostrar un loading
 */
@Component({
  selector: 'loading-component',
  templateUrl: './loading.component.html',
  styleUrls: ['loading.component.css', 'loading.animation.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoadingComponent {
  /**
   * Host service para loading
   */
  readonly loadingHostService = inject(LoadingHostService)
}
