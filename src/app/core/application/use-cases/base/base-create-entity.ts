import { inject } from "@angular/core"
import { UseCaseResponse } from "../../../domain/interfaces/use-case"
import { ResponseData } from "../../../domain/models/responses"
import { Repository } from "../../../domain/repositories/repository.service"
import { LoadingHostService } from "../../../../components/loading/loading.host.service"
import { map, Observable } from "rxjs"

/**
 * Clase base para crear entidades
 */
export abstract class BaseCreateEntity<TRequest, TEntity> implements
  UseCaseResponse<TRequest, ResponseData<TEntity>>
{
  /**
   * Repositorio
   */
  private readonly repository = inject(Repository)
  /**
   * Host de loading
   */
  private readonly loadingService = inject(LoadingHostService)

  /**
   * Constructor de la clase para crear entidades
   * @param url Url del endpoint
   */
  constructor(public url : string){}

  /**
   * Handler de creación de tipos de documentos
   * @param request Dto de entrada para la api
   */
  handle(request: TRequest): Observable<ResponseData<TEntity>> {
    this.loadingService.show()
    return this.repository
      .post<ResponseData<TEntity>, TRequest>(
        this.url, request, {
        withSuccesAlert: true, withBadRequestAlert: true
      }).pipe(
        map(e => e.body!)
      )
  }

  /**
   * Setea url en caso de ser necesario
   * @param newUrl Nueva url
   */
  setUrl(newUrl : string) {
    this.url = newUrl;
  }
}
