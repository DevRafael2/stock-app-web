import { HttpClient, HttpResponse } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

/**
 * Interfaz para manejar opciones
 */
export interface RequestOptions {
  /**
   * Indica si mostrará una alerta si al respuesta es exitosa
   */
  withSuccesAlert? : boolean,
  /**
   * Indica si mostrará alerta en caso de un bad request
   */
  withBadRequestAlert? : boolean,
  /**
   * Indica si mostrará alerta en caso de no autorizado
   */
  withUnAuthorizeAlert? : boolean,
  /**
   * Indica si mostrará alerta en caso de no tener permisos
   */
  withForbiddenAlert? : boolean,
  /**
   * Indica si mostrará alerta en caso de entregar not found
   */
  withNotFoundAlert? : Boolean,
}

/**
 * Repositorio para consultar api
 */
@Injectable({
  providedIn: 'root'
})
export class Repository {
  /**
   * Cliente http
   */
  readonly httpClient = inject(HttpClient)
  /**
   * Metodo para obtener información a partir de http
   */
  get<TData>(url : string, params : any = null, options : RequestOptions = {}) : Observable<HttpResponse<TData>> {
    if(params == null)
      return this.httpClient.get<TData>(url, { observe: 'response' })

    return this.httpClient.get<TData>(`${url}?${this.toQueryParams(params)}`, { observe: 'response' })
  }

  /**
   * Metodo para realizar petición post
   * @param url Endpoint al que realiza la petición
   * @param request Tipo de dato a devolver si sale exitoso
   * @returns Retorna el tipo de dato indicado si sale exitoso
   */
  post<TData, TRequest>(url : string, request : TRequest, options : RequestOptions = {}) : Observable<HttpResponse<TData>> {
    return this.httpClient.post<TData>(url, request, { observe: 'response', headers: this.toOptionsHeaders(options) })
  }

  /**
   * Metodo para realizar petición put
   * @param url Endpoint al que realiza la petición
   * @param request Tipo de dato a devolver si sale exitoso
   * @returns Retorna el tipo de dato indicado si sale exitoso
   */
  put<TData, TRequest>(url : string, request : TRequest, options : RequestOptions = {}) : Observable<HttpResponse<TData>> {
    return this.httpClient.put<TData>(url, request, { observe: 'response', headers: this.toOptionsHeaders(options) })
  }

  /**
   * Metodo para realizar petición patch
   * @param url Endpoint al que realiza la petición
   * @param request Tipo de dato a devolver si sale exitoso
   * @returns Retorna el tipo de dato indicado si sale exitoso
   */
  patch<TData, TRequest>(url : string, request : TRequest | null = null, options : RequestOptions = {}) : Observable<HttpResponse<TData>> {
    return this.httpClient.patch<TData>(url, request, { observe: 'response', headers: this.toOptionsHeaders(options) })
  }

  /**
   * Metodo para realizar petición patch
   * @param url Endpoint al que realiza la petición
   * @param request Tipo de dato a devolver si sale exitoso
   * @returns Retorna el tipo de dato indicado si sale exitoso
   */
  delete<TData>(url : string, options : RequestOptions = {}) : Observable<HttpResponse<TData>> {
    return this.httpClient.delete<TData>(url, { observe: 'response', headers: this.toOptionsHeaders(options) });
  }

  /**
   * Metodo para convertir objeto a queryparams
   * @param obj Objeto a convertir en query params
   * @returns retorna un string queryParams
   */
  private toQueryParams(obj: Record<string, any>): string {
    return Object.entries(obj)
      .filter(([_, value]) => value !== null && value !== undefined)
      .map(([key, value]) =>
        encodeURIComponent(key) + "=" + encodeURIComponent(String(value))
      )
      .join("&");
  }

  private toOptionsHeaders(options : RequestOptions) : any {
    return {
      'alert-bad-request': `${options.withBadRequestAlert}`,
      'alert-forbiden': `${options.withForbiddenAlert}`,
      'alert-success': `${options.withSuccesAlert}`
    }
  }
}
