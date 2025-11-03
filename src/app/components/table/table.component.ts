import { ChangeDetectionStrategy, Component, computed, effect, input, model, output, signal, TemplateRef } from "@angular/core";
import { OptionSelect, SelectComponent } from "../form/controls/select/select.component";
import { DialogComponent } from "../dialogs/dialog.component";
import { NgTemplateOutlet } from "@angular/common";

export interface TableColumn {
  name : string,
  properyBind : string
}

@Component({
  selector: 'table-component',
  templateUrl: './table.component.html',
  styleUrls: ['./styles/table.component.css',
    './styles/paginator.component.css',
    './styles/table-container.component.css'],
  imports: [SelectComponent, DialogComponent, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TableComponent {
  /**
   * Indica si la tabla esta cargando
   */
  readonly isLoading = input<boolean>(false)
  /**
   * El valor se usará como key para buscar en las propiedades de un item
   * y utilizarla para mostrar mensajes al usuario
   */
  readonly properyKeyName = input<string>("name");
  /**
   * Datos a mostrar
   */
  readonly data = input<any[]>([])
  /**
   * Columnas a mostrar
   */
  readonly columns = input<TableColumn[]>([])
  /**
   * Valor de pagina
   */
  readonly page = input<number>(1)
  /**
   * Valor del tamaño de pagina
   */
  readonly size = signal<number>(5)
  /**
   * Evento de cambio de pagina
   */
  readonly changePage = output<number>()
  /**
   * Evento de cambio de tamaño pagina
   */
  readonly changeSizePage = output<number>()
  /**
   * Indica si el modal debe de eliminar objeto debe cerrarse
   */
  readonly showDeleteAlert = signal<Boolean>(false)
  /**
   * Evento que emite un objeto a eliminar
   */
  readonly onDeleteItem = output<any>()
  /**
   * Evento que emite un objeto a modificar
   */
  readonly onUpdateItem = output<any>()
  /**W
   * Item a eliminar
   */
  readonly deleteItem = signal<any | null>(null);
  /**
   * Total de items o datos
   */
  readonly countItems = input<number>(0)
  /**
   * Indica si puede editar
   */
  readonly canEdit = input<boolean>(true)
  /**
   * Indica si puede eliminar
   */
  readonly canDelete = input<boolean>(true)
  /**
   * Indica si puede agregar registros
   */
  readonly canAdd = input<boolean>(true)
  /**
   * Indica si mostrar total de elementos
   */
  readonly withTotalInfo = input<boolean>(true)
  /**
   * Señal computada para obtener el nombre de un item seleccionado
   */
  readonly getItemName = computed(() =>
    `¿Seguro que desea eliminar ${this.deleteItem() != null ? this.deleteItem()[this.properyKeyName()] : 'este item'}?`);

  /**
   * Indica si se mostrará botón de exportar datos
   */
  readonly withExportButton = input<boolean>(true)
  /**
   * Tamaños de pagina
   */
  readonly defaultSizes = signal<OptionSelect[]>([
    { text: '5', value: 5 },
    { text: '10', value: 10 },
    { text: '15', value: 15 },
    { text: '20', value: 20 },
    { text: '50', value: 50 },
    { text: '100', value: 100 }
  ])

  /**
   * Emite evento refresh
   */
  readonly onRefresh = output<void>()
  /**
   * Emite evento de agregar
   */
  readonly onAdd = output<void>()
  /**
   * Template para botones adicionales
   */
  readonly templateOtherButtons = input<TemplateRef<any> | null>(null)

  /**
   * Inicializa el table-component
   */
  constructor() {
    effect(() => {
      if(!this.showDeleteAlert() && this.deleteItem() != null) {
        this.deleteItem.set(null)
      }
    })
  }
  /**
   * Cantidad de paginas
   * */
  readonly pages = input<OptionSelect[]>([])

  /**
   * Metodo para cambiar los valores de la pagina desde los botones
   * @param value Valor a agregar a la pagina actual
   */
  changePageBtn(value : number) {
    const newPage = this.page() + value
    if(newPage > 0 && newPage <= this.pages().length)
      this.changePage.emit(newPage)
  }
  /**
   * Metodo si se clickea el eliminar
   */
  onClickDelete(item : any) : void {
    this.deleteItem.set(item)
    this.showDeleteAlert.set(true)
  }

  /**
   * Metodo para confirmar item eliminado y emitir el elemento
   */
  onConfirmDelete() {
    this.onDeleteItem.emit(this.deleteItem())
    this.deleteItem.set(null)
    this.showDeleteAlert.set(false)
  }
}
