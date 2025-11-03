/**
 * Request para agregar un movimiento
 */
export interface StockHistoryProductRequest {
  /**
   * Id del producto
   */
  productId : number,
  /**
   * Cantiadad a registrar
   */
  amount : number
}

/**
 * Dto de salida para historial creado
 */
export interface SampleStockHistoryProductResponse extends StockHistoryProductRequest {
  /**
   * Id de usuario que creo el registro
   */
  userId : string
}
