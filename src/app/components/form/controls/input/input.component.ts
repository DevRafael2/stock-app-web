import { Component, effect, forwardRef, input, model, signal } from "@angular/core";
import { ControlContainer, ControlValueAccessor, FormControl, FormGroupDirective, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";

/**
 * Inpuit component no enlazado a un form
 */
@Component({
  selector: 'input-component',
  templateUrl: 'input.component.html',
  styleUrl: 'input.component.css',
  host: { '[class.d-block]' : 'true' },
  imports: [ReactiveFormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ],
  viewProviders:[{ provide: ControlContainer, useExisting: FormGroupDirective }]
})
export class InputComponent implements ControlValueAccessor {

  onTouched = () => {}
  onChange = (_value : any) => {}
  /**
   * Valor del input
   */
  value = model<any>(null)

  /**
   * Metodo de escritura o cambio de valor
   * @param value Nuevo valor
   */
  writeValue(value: any): void {
    if(value !== this.value())
      this.value.set(value)
  }
  /**
   * Registra onchange
   * @param fn funcion onchange
   */
  registerOnChange(fn: any): void {
    this.onChange = fn
  }
  /**
   * Registra ontouch
   * @param fn funcion
   */
  registerOnTouched(fn: any): void {
    this.onTouched = fn
  }
  /**
   * Metodo de comportamiento del disabled
   * @param isDisabled indica si es disabled
   */
  setDisabledState?(isDisabled: boolean): void {
    // isDisabled ? this.control().disable() : this.control().enable()
  }

  /**
   * Evento de escritura
   * @param event Modelo de evento de escritura
   */
  onInput(event : Event) {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
    this.onChange(this.value());
  }

  /**
   * Icono en caso de ser null no se mostrará nada
   */
  readonly icon = input<string | null>(null)

  /**
   * Label del input
   */
  readonly label = input<string | null>(null)

  /**
   * Placeholder del input
   */
  readonly placeholder = input<string | null>(null);

  /**
   * Tipo del input
   */
  readonly type = input<'text' | 'password'>('text')
}
