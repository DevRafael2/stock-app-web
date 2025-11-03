import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from "@angular/core";
import { TableComponent } from "../../components/table/table.component";
import { GetProductsHandler } from "../../core/application/use-cases/products/get-products.use-case";
import { ProductResponse, StockHistoryProductResponse } from "../../core/domain/models/products/product-response";
import { QueryParams } from "../../core/domain/primitives/query-params";
import { BaseGetComponent } from "../base/base-get.component";
import { DialogComponent } from "../../components/dialogs/dialog.component";
import { StockHistoryComponent } from "../stock-history/stock-history.component";
import { ChangeStockComponent } from "./change-stock/change-stock.component";
import { ChangeStockHandler } from "../../core/application/use-cases/products/change-stock.use-case";
import { StockHistoryProductRequest } from "../../core/domain/models/products/product-request";

/**
 * Vista de productos
 */
@Component({
  selector: 'products-view-component',
  templateUrl: './products.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TableComponent, DialogComponent, StockHistoryComponent, ChangeStockComponent],
  providers: [GetProductsHandler, ChangeStockHandler]
})
export class ProductsComponent extends BaseGetComponent<ProductResponse, QueryParams> implements OnInit {
  /**
   * Indica si se mostrará el modal
   */
  readonly showDialogHistory = signal<boolean>(false)

  /**
   * Indica si se mostrará el modal de movimientos
   */
  readonly showChangeStock = signal<boolean>(false)

  /**
   * Cantidad a mover
   */
  readonly amount = signal<number>(1)

  /**
   * Handler para realizar cambios de stock
   */
  readonly changeStockHandler = inject(ChangeStockHandler)

  /**
   * Request para realizar un movimiento
   */
  readonly changeStockRequest = signal<StockHistoryProductRequest>({ productId: 0, amount: 1 })

  /**
   * Señal para obtener nombre de producto
   */
  readonly getNameProduct = computed<string | null>(() =>
    (this.changeStockRequest().productId == 0 ? null : this.data().find(e => e.id == this.changeStockRequest().productId)!.name))

  constructor() {
    super(inject(GetProductsHandler));
    this.columns.set([
      { name: 'Nombre', properyBind: 'name' },
      { name: 'Cantidad', properyBind: 'amount' }
    ])
  }

  ngOnInit(): void {
    this._onRefresh.next(this.queryParams())
  }

  /**
   * Metodo para registrar evento de cambio de valor
   * @param amount Cantidad nueva
   */
  changeAmount(amount : number) : void {
    this.amount.set(amount)
    this.changeStockRequest.update(e => ({...e, amount: amount}))
  }

  /**
   * Evento de click para cuando se quiere registrar
   * un nuevo movimiento
   * @param productId Id del producto
   */
  onRegisterNewStock(productId : number) : void {
    this.showChangeStock.set(true)
    this.changeStockRequest.set({productId: productId, amount: 1})
  }

  /**
   * Metodo para realizar el movimiento
   */
  registerNewStock() : void {
    this.changeStockHandler.handle(this.changeStockRequest())
      .subscribe(e => {
        this.showChangeStock.set(false)
        this.changeStockRequest.set({productId: 0, amount: 1})
        this.amount.set(1)
        this._onRefresh.next(this.queryParams())
      })
  }
}
