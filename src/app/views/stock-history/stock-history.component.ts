import { ChangeDetectionStrategy, Component, inject, input, OnInit, signal } from "@angular/core";
import { BaseGetComponent } from "../base/base-get.component";
import { StockHistoryProductResponse } from "../../core/domain/models/products/product-response";
import { GetHistoryProductsHandler, HistoryProductQueryParams } from "../../core/application/use-cases/products/get-history-product.use-case";
import { TableComponent } from "../../components/table/table.component";

/**
 * Vista de historial general
 */
@Component({
  selector: 'stock-history-view-component',
  templateUrl: './stock-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [GetHistoryProductsHandler],
  imports: [TableComponent]
})
export class StockHistoryComponent extends BaseGetComponent<StockHistoryProductResponse, HistoryProductQueryParams> implements OnInit {

  /**
   * Indica si debe refrescar la información cuando el componente se cargue
   */
  readonly initRefresh = input<boolean>(true)

  constructor() {
    super(inject(GetHistoryProductsHandler));
    this.columns.set([
      { name: 'Producto', properyBind: 'product' },
      { name: 'Cantidad', properyBind: 'amount' },
      { name: 'Operación', properyBind: 'operation' },
      { name: 'Fecha', properyBind: 'createdAt' },
    ])
  }


  ngOnInit(): void {
    console.log(this.initRefresh())
    if(this.initRefresh() == true)
      this._onRefresh.next(this.queryParams())
  }

  /**
   * Metodo para setear manualmente el productId
   * @param productId Id de producto
   */
  setProductId(productId : number) : void {
    this.queryParams.update(e => ({...e, productId: productId}))
  }
}
