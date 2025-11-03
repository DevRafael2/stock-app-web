import { Injectable } from "@angular/core";
import { SampleStockHistoryProductResponse, StockHistoryProductRequest } from "../../../domain/models/products/product-request";
import { BaseCreateEntity } from "../base/base-create-entity";

/**
 * Handler para realizar un movimiento
 */
@Injectable({providedIn: 'any'})
export class ChangeStockHandler extends BaseCreateEntity<StockHistoryProductRequest, SampleStockHistoryProductResponse> {
  constructor() {
    super('products/stock');
  }
}
