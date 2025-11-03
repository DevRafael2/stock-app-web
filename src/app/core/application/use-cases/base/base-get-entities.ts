import { inject } from "@angular/core";
import { ResponseDataPaginate } from "../../../domain/models/responses";
import { Repository } from "../../../domain/repositories/repository.service";
import { UseCaseResponse } from "../../../domain/interfaces/use-case";
import { map, Observable } from "rxjs";

/**
 * Clase base para obtener elementos paginados
 */
export abstract class BaseGetEntities<TRequest, TEntity> implements UseCaseResponse<TRequest, ResponseDataPaginate<TEntity[]>> {
  /**
   * Servicio de contexto para otros servicios
   */
  readonly repository = inject(Repository)

  /**
   * Inicializa la clase para obtener elementos paginados
   * @param url Url del endpoint
   */
  constructor(protected url : string) {}

  /**
   * Handler para obtener datos
   * @param request Request
   * @returns Retorna respuesta paginada
   */
  handle(request: TRequest): Observable<ResponseDataPaginate<TEntity[]>> {
     return this.repository.get<ResponseDataPaginate<TEntity[]>>(this.url, request)
          .pipe(map(e => e.body!))
  }

  /**
   * Setea url en caso de ser necesario
   * @param newUrl Nueva url
   */
  setUrl(newUrl : string) {
    this.url = newUrl;
  }
}
