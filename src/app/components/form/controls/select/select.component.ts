import { Component, computed, effect, ElementRef, forwardRef, HostListener, inject, input, model, signal } from "@angular/core";
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from "@angular/forms";
import { InputComponent } from "../input/input.component";

/**
 * Interfaz que modela los datos de un option
 */
export interface OptionSelect {
  /**
   * Texto a mostrar
   */
  text: string,
  /**
   * Valor de la opción
   */
  value : any,
  /**
   * Objeto enlazado
   */
  object?: any
}

/**
 * Componente select
 */
@Component({
  selector: 'select-component',
  templateUrl: './select.component.html',
  styleUrls: ['./styles/select.component.css', './styles/select-items.component.css'],
  host: { '[class.d-flex]' : 'true' },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ],
  imports: [InputComponent]
})
export class SelectComponent implements ControlValueAccessor {
  onTouched = () => {}
  onChange = (_value : any) => {}

  /**
   * Valor del select
   */
  readonly value = model<any>(null)
    /**
   * Label del select
   */
  readonly label = input<string | null>(null)
  /**
   * Opciones del select
   */
  readonly options = input<OptionSelect[]>([])
  /**
   * Señal que indica si el select esta abierto
   */
  readonly isOpen = signal<boolean>(false)
  /**
   * Texto del filtro de opciones
   */
  readonly textFilter = signal<string | null>(null)
  /**
   * placeholder del select
   */
  readonly placeholder = input<string | null>(null)
  /**
   * Texto hint o helper text
   */
  readonly helperText = input<string | null>(null)
  /**
   * Indica si esta presente el campo de busqueda
   */
  readonly withSearch = input<boolean>(true)
  /**
   * Icono si aplica
   */
  readonly icon = input<string | null>(null)
  /**
   * ElemntRef
   */
  readonly eRef = inject(ElementRef)
  /**
   * Señal computada para obtener opciones
  */
  readonly getOptions = computed(() =>
  this.options().filter(e => e.text.toLowerCase().includes(this.textFilter()?.toLowerCase() ?? "")))

 /**
  * Valor del select
  */
  readonly selectValueText = computed(() =>
    (this.value() == undefined || this.value() == null || this.value() == '') ?
      null :
      this.options().find(e => e.value == this.value())?.text ?? this.value())
  /**
  * Metodo de escritura o cambio de valor
  * @param value Nuevo valor
  */
  writeValue(value: any): void {
    if(value !== this.value())
    {
      this.value.set(value)
      this.onChange(this.value())
    }
    this.isOpen.set(false)
    this.textFilter.set(null)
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
    // isDisabled ? this.control()?.disable() : this.control()?.enable()
  }

  onOpen() {
    this.isOpen.set(!this.isOpen())
    if (this.isOpen()) {
      // calcular posición y decidir dirección
      const rect = this.eRef.nativeElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const spaceBelow = windowHeight - rect.bottom;
      const dropdownHeight = 250; // altura máxima esperada del menú (ajústala)

      if (spaceBelow < dropdownHeight) {
        this.eRef.nativeElement.classList.add("drop-up");
      } else {
        this.eRef.nativeElement.classList.remove("drop-up");
      }
    }
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: Event) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.isOpen.set(false)
    }
  }

}
