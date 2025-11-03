/**
 * Response para productos
 */
export interface ProductResponse {
  /**
   * Id del producto
   */
  id: number,
  /**
   * Nombre del producto
   */
  name: string,
  /**
   * Cantidad actual del producto
   */
  amount: number
}

export interface StockHistoryProductResponse {
  /**
   * Nombre del producto
   */
  product : string,
  /**
   * Cantidad del movimiento
   */
  amount : number,
  /**
   * Fecha en que se realizó el movimiento
   */
  createdAt : string,
  /**
   * Que operación se realizó
   */
  operation : string
}
