import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';

/**
 * Componente de dialog, rango z-index: 700
 */
@Component({
  selector: 'dialog-component',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DialogComponent {
  /**
   * Indica si el modal se expande por toda la ventana o solo por su tamaño
   * @default false
   */
  readonly fullSize = input<Boolean>(false)
  /**
   * Añade al header un boton de cerrado
   */
  readonly withButtonClose = input<Boolean>(true)
  /**
   * Indica si se muestra el modal
   */
  readonly show = input<Boolean>(false)
  /**
   * Evento por si el componente cambia el valor
   */
  readonly showChange = output<Boolean>()

  /**
   * Evento para cerrar el modal
   */
  onClose() {
    this.showChange.emit(false)
  }
}
