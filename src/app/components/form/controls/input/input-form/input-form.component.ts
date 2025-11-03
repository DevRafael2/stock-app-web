import { Component, effect, forwardRef, input } from "@angular/core";
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from "@angular/forms";

/**
 * Input que recibe formControl para validaciones especificas
 */
@Component({
  selector: 'input-form-component',
  templateUrl: './input-form.component.html',
  styleUrl: './../input.component.css',
  imports: [ReactiveFormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputFormComponent),
      multi: true
    }
  ]
})
export class InputFormComponent implements ControlValueAccessor {
  onTouched = () => {}
  onChange = (_value : any) => {}
  /**
   * Form Control
   */
  readonly control = input.required<FormControl<any>>()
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
  readonly type = input<'text' | 'password' | 'number'>('text')

  /**
   * Validacion de minimo de caracteres
   */
  readonly minLength = input<number | null>(null)
  /**
   * Validacion de maximo de caracteres
   */
  readonly maxLength = input<number | null>(null)
  /**
   * Validacion de requerido
   */
  readonly isRequired = input<boolean>(false)


  constructor() {
    effect(() => {
      const currentSignalValue = this.control().value

      if(this.control().dirty || this.control().touched) {
        const newValue = this.control().value
        if(newValue !== currentSignalValue)
          this.onChange(newValue)
      }
    })
  }


  /**
   * Metodo de escritura o cambio de valor
   * @param value Nuevo valor
   */
  writeValue(value: any): void {
    if(value !== this.control().value)
      this.control().setValue(value)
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
    isDisabled ? this.control().disable() : this.control().enable()
  }
}
