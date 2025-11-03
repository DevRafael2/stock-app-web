import { DestroyRef, inject, signal } from "@angular/core";
import { BehaviorSubject, catchError, Observable, of, Subject, switchMap } from "rxjs";
import { Router } from '@angular/router';
import { Response, ResponseDataPaginate } from '../../core/domain/models/responses';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup } from '@angular/forms';
import { QueryParams } from "../../core/domain/primitives/query-params";
import { TableColumn } from "../../components/table/table.component";
import { OptionSelect } from "../../components/form/controls/select/select.component";
import { AuthService } from "../../core/domain/services/auth.service";

export abstract class BaseGetComponent<TData, TQueryParams extends QueryParams> {

  /**
   * Handler para obtener los datos
   */
  getQuery : any
  /**
   * Handler para eliminar entidades
   */
  deleteCommand : any
  /**
   * Builder form
   */
  readonly formBuilder = inject(FormBuilder)
  /**
   * Enrutador
   */
  readonly router = inject(Router)
  /**
   * Titulo de la vista
   */
  readonly title = signal<string>("")
  /**
   * Referencia destroy
   */
  readonly destroyedRef = inject(DestroyRef)
  /**
   * Datos
   */
  readonly data = signal<TData[]>([])
  /**
   * Columnas de la tabla
   */
  readonly columns = signal<TableColumn[]>([])
  /**
   * Indica si esta cargando la información
   */
  readonly isLoadingData = signal<boolean>(true)
  /**
   * Paginas
   */
  readonly pages = signal<OptionSelect[]>([])
  /**
   * Objeto para modelar query params
   */
  readonly queryParams = signal<TQueryParams | QueryParams | any>({ currentPage: 1, pageSize: 5 })
  /**
   * Total de datos
   */
  readonly countData = signal<number>(0)
  /**
   * Servicio de autenticación
   */
  readonly authService = inject(AuthService)
  /**
   * Sujeto refresh
   */
  readonly _onRefresh = new Subject<TQueryParams | QueryParams>()
  readonly onRefresh$ = this._onRefresh.asObservable()

  /**
   * Constructor de base
   */
  constructor(getQuery : any, deleteCommand? : any) {
    this.getQuery = getQuery
    this.deleteCommand = deleteCommand

    this.onRefresh$.pipe(
      switchMap((qp) => {
        this.isLoadingData.set(true)
        return this.getQuery.handle(qp) as Observable<ResponseDataPaginate<any>>
      }),
      takeUntilDestroyed(this.destroyedRef))
      .subscribe((e) => this.refreshHandler(e))
  }

  /**
   * Metodo para definir el comporta
   * @param e Response data
   */
  refreshHandler(e : ResponseDataPaginate<TData[]>) {
    this.data.set(e.data ?? [])
    const setActualPage = (e.actualPage > e.countPages && e.countPages > 0) ? e.countPages : e.actualPage
    this.queryParams.update(q => ({...q, currentPage: setActualPage }))

    if(e.actualPage > e.countPages && e.countPages > 0)
      this._onRefresh.next(this.queryParams())

    this.setPages(e)

    this.countData.set(e.countData)
    this.isLoadingData.set(false)
  }

  /**
   * Metodo para setear nuevo valor de pagina
   * @param newValue Nuevo valor de pagina
   */
  updatePage(newValue: number) : void {
    this.queryParams.update(q => ({...q, currentPage: newValue}))
    this._onRefresh.next(this.queryParams())
  }

  /**
   * Metodo para setear tamaño de pagina
   * @param newValue Nuevo valor de tamaño de pagina
   */
  updatePageSize(newValue : number) : void {
    this.queryParams.update(q => ({...q, pageSize: newValue}))
    this._onRefresh.next(this.queryParams())
  }

  /**
   * Metodo que dispara handler de delete
   * @param item item a eliminar
   */
  onDelete(item : any) {
    this.isLoadingData.set(true)
    this.deleteCommand.handle(item._id)
    .pipe(
      catchError(() => {
        this.isLoadingData.set(false)
        return of({ statusResponse: 500 } as Response)
      })
    ).subscribe((e : any) => {
        this.isLoadingData.set(false)
        this._onRefresh.next(this.queryParams())
      })
  }

  /**
   * Metodo para resetear un formulario
   * @param form Fomrulario a resetear
   */
  cleanForm(form : FormGroup<any>) {
    form.reset();
  }

  /**
   * Metodo para definir el select de paginas
   * @param response queryparams
   */
  private setPages(response : any) {
    let arrayPages : OptionSelect[] = []
    let i = 1;
    do {
      arrayPages.push({text: `${i}`, value:i })
      i++;
    } while(i <= response.countPages)
    this.pages.set(arrayPages)
  }
}
