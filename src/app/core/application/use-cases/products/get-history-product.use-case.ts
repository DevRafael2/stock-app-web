import { Injectable } from "@angular/core";
import { BaseGetEntities } from "../base/base-get-entities";
import { QueryParams } from "../../../domain/primitives/query-params";
import { StockHistoryProductResponse } from "../../../domain/models/products/product-response";

/**
 * Query params para hitorial de productos
 */
export interface HistoryProductQueryParams extends QueryParams {
  /**
   * Id de producto
   */
  productId? : number
}

/**
 * Handler para obtener historial de productos
 */
@Injectable({providedIn:'any'})
export class GetHistoryProductsHandler extends BaseGetEntities<HistoryProductQueryParams, StockHistoryProductResponse>
{
  constructor() {
    super('products/stock');
  }
}
