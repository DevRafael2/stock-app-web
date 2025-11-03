import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";

/**
 * Componente para realizar movimientos al stock
 */
@Component({
  selector: 'change-stock-component',
  templateUrl: './change-stock.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangeStockComponent {
  /**
   * Cantidad a registrar
   */
  readonly amount = input<number>(1)
  /**
   * Evento de cambio
   */
  readonly amountChange = output<number>()

  /**
   * Metodo para agregar o restar una cantidad
   * @param newAmount Nueva cantidad a restar o sumar
   */
  changeAmount(newAmount : number) {
    this.amountChange.emit(this.amount() + newAmount)
  }
}
