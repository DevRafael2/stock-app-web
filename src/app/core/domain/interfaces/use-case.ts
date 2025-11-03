import { Observable } from "rxjs";

/**
 * Interfaz para casos de uso
 * TRequest: Tipo de request que requiere el handle
 */
export interface UseCase<TRequest> {
  /**
   * Handler
   * @param request Request
   */
  handle(request : TRequest) : void;
}

/**
 * Interfaz para casos de uso
 * TRequest: Tipo de request que requiere el handle
 * TResponse: Tipo de respuesta que entrega en observable
 */
export interface UseCaseResponse<TRequest, TResponse> {
  /**
   * Handler
   * @param request Request
   */
  handle(request: TRequest) : Observable<TResponse>;
}
