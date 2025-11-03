/**
 * Interfaz de queryparams base
 */
export interface QueryParams {
  /**
   * Tamaño de pagina
   */
  pageSize? : number | null | undefined,
  /**
   * Pagina actual
   */
  currentPage? : number | null | undefined,
}
