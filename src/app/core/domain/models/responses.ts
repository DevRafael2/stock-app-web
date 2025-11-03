/**
 * Respuesta basica del servidor
 */
export interface Response {
  /**
   * Mensaje
   */
  message : string,
  /**
   * StatusCode http
   */
  statusResponse : number,
  /**
   * Errores si aplica
   */
  errors : string[]
}

/**
 * Respuesta con datos
 */
export interface ResponseData<TData> extends Response {
  /**
   * Datos recibidos
   */
  data : TData
}

/**
 * Respuesta con datos
 */
export interface ResponseDataPaginate<TData> extends Response {
  /**
   * Datos recibidos
   */
  data : TData
  /**
   * Cantidad de datos totales en base de datos
   */
  countData: number,
  /**
   * Cantidad de paginas disponibles
   */
  countPages: number,
  /**
   * Pagina actual
   */
  actualPage : number,
}
