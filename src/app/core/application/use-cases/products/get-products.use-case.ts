import { Injectable } from "@angular/core";
import { BaseGetEntities } from "../base/base-get-entities";
import { QueryParams } from "../../../domain/primitives/query-params";
import { ProductResponse } from "../../../domain/models/products/product-response";

/**
 * Handler para obtener productos
 */
@Injectable({providedIn:'any'})
export class GetProductsHandler extends BaseGetEntities<QueryParams, ProductResponse>
{
  constructor() {
    super('products');
  }
}
