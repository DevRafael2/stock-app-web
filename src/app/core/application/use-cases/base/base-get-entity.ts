import { inject } from "@angular/core"
import { UseCaseResponse } from "../../../domain/interfaces/use-case"
import { ResponseData } from "../../../domain/models/responses"
import { Repository } from "../../../domain/repositories/repository.service"
import { map, Observable } from "rxjs"

/**
 * Clase base para obtener una entidad
 */
export abstract class BaseGetEntity<TEntity, TId> implements
  UseCaseResponse<TId, ResponseData<TEntity>> {
  /**
   * Servicio de contexto para otros servicios
   */
  readonly repository = inject(Repository)

  /**
   * Constructor de clase base para obtener una entidad
   */
  constructor(public url : string) {}

  /**
   * Handler para tipos de documento
   * @param request Id del tipo de documento a consultar
   */
  handle(request: TId) : Observable<ResponseData<TEntity>> {
    return this.repository.get<ResponseData<TEntity>>(
      `${this.url}/${request}`)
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
