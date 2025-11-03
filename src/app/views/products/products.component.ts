import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from "@angular/core";
import { TableComponent } from "../../components/table/table.component";
import { GetProductsHandler } from "../../core/application/use-cases/products/get-products.use-case";
import { ProductResponse, StockHistoryProductResponse } from "../../core/domain/models/products/product-response";
import { QueryParams } from "../../core/domain/primitives/query-params";
import { BaseGetComponent } from "../base/base-get.component";
import { DialogComponent } from "../../components/dialogs/dialog.component";
import { of, Subject, switchMap } from "rxjs";
import { GetHistoryProductsHandler, HistoryProductQueryParams } from "../../core/application/use-cases/products/get-history-product.use-case";
import { StockHistoryComponent } from "../stock-history/stock-history.component";

/**
 * Vista de productos
 */
@Component({
  selector: 'products-view-component',
  templateUrl: './products.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TableComponent, DialogComponent, StockHistoryComponent],
  providers: [GetProductsHandler]
})
export class ProductsComponent extends BaseGetComponent<ProductResponse, QueryParams> implements OnInit {
  /**
   * Indica si se mostrará el modal
   */
  readonly showDialogHistory = signal<boolean>(false)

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
}
