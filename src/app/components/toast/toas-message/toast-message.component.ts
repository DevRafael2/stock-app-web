import {AfterViewInit, Component, computed, inject, input, OnDestroy, OnInit, signal} from '@angular/core';
import {ToastHostService, ToastMessage} from '../toast.host.service';

/**
 * Componente de toast individual
 */
@Component({
  selector: 'toast-message',
  templateUrl: './toast-message.component.html'
})
export class ToastMessageComponent implements AfterViewInit, OnDestroy {
  /**
   * Servicio host para toast
   */
  readonly toastHostService = inject(ToastHostService)

  private timeoutId: any;
  /**
   * Toast mensaje
   */
  readonly toastMessage = input<ToastMessage>()


  /**
   * Ciclo de vida despues de renderizar componentes
   */
  ngAfterViewInit(): void {
    // console.log("Se retire toast:" + this.toastMessage()!.id)
    // this.toastHostService.removeToastMessage(this.toastMessage()!)
  }

  ngOnDestroy(): void {

  }
}
