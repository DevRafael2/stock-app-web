import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ToastHostService} from './toast.host.service';
import {ToastMessageComponent} from './toas-message/toast-message.component';

/**
 * Componente que muestra los toast
 */
@Component({
  selector: 'toast-component',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.css'],
  imports: [ToastMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ToastComponent {

  /**
   * Servicio host para toast
   */
  readonly toastHostService = inject(ToastHostService)
}
