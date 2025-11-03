import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, ElementRef, forwardRef, HostListener, inject, input, model, Signal, signal, WritableSignal } from "@angular/core";
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR } from "@angular/forms";
import { OptionSelect } from "../select.component";
import { InputComponent } from "../../input/input.component";
import { takeUntilDestroyed, toObservable, toSignal } from "@angular/core/rxjs-interop";
import { ConstantPool } from "@angular/compiler";

@Component({
  selector: 'select-form-component',
  templateUrl: './select-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [InputComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectFormComponent),
      multi: true
    }
  ],
  styleUrls: ['../styles/select.component.css', '../styles/select-items.component.css']
})
export class SelectFormComponent implements ControlValueAccessor {
  onTouched = () => {}
  onChange = (_value : any) => {}

  /**
   * Valor del select
   */
  readonly control = input.required<FormControl<any>>()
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
   * ElemntRef
   */
  readonly eRef = inject(ElementRef)
  /**
   * Icono si aplica
   */
  readonly icon = input<string | null>(null)

  /**
   * Valor del input
   */
  value = signal<any>(null)
  /**
   * Señal computada para obtener opciones
   */
  readonly getOptions = computed(() =>
  this.options().filter(e => e.text.toLowerCase().includes(this.textFilter()?.toLowerCase() ?? "")))

 /**
  * Valor del select
  */
  readonly selectValueText = computed(() => {
    if(this.value() == 0 || this.value() == null || this.value() == undefined)
      return null;
    return this.options().find(e => e.value == this.value())?.text ?? this.value();
  })

  /**
   * Referencia destroy
   */
  readonly destroyRef = inject(DestroyRef)

  /**
   * Indica si ya se suscribio al evento de cambios de valor
   */
  private isSuscribeValue = false;

  constructor() {
    effect(() => {
      const currentSignalValue = this.control().value
      if((this.control() != null && this.control() != undefined) && !this.isSuscribeValue)
      {
        this.isSuscribeValue = true;
        this.value.set(this.control().value)
        this.control().valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(e => this.value.set(e))
      }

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
    {
      this.control().setValue(value)
      this.onChange(this.control().value)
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
    this.control().markAsTouched()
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
