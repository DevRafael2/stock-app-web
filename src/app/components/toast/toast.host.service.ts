import {computed, Injectable, signal} from '@angular/core';
import {concatMap, mergeMap, Observable, of, Subject, switchMap, tap, timer} from 'rxjs';

/**
 * Interfaz que modela mensajes de toast
 */
export interface ToastMessage {
  /**
   * Identificador del toast
   */
  id? : string;
  /**
   * Mensaje del toast
   */
  message: string;
  /**
   * Tipo del toast
   */
  type: 'error' | 'success' | 'info' | 'warning' | 'danger';
  /**
   * Tiempo en milisegundos
   */
  time? : number;
}

/**
 * Servicio host para toast
 */
@Injectable({
  providedIn: 'root'
})
export class ToastHostService {

  private readonly isWorkingQueue = signal<Boolean>(false)
  /**
   * Cola de mensajes por mostrar
   */
  private readonly _queueMessages = signal<ToastMessage[]>([]);
  /**
   * Señal computada de lectura para obtener mensajes toast
   */
  readonly queueMessages = computed<ToastMessage[]>(() => this._queueMessages())

  /**
   * Sujeto con cola de eliminación
   * @private
   */
  private toastQueue$ = new Subject<{ toast: ToastMessage, fn: (toast: ToastMessage) => Observable<void> }>();

  constructor() {
    this.toastQueue$
      .pipe(
        mergeMap((toastFn) => toastFn.fn(toastFn.toast))
      )
      .subscribe();
  }
  /**
   * Agrega un mensaje a la cola
   * @param message
   */
  addToastMessage(message: ToastMessage): void {
    message.id = this.generateUUID()
    this.toastQueue$.next({ toast: message, fn: (toast: ToastMessage) => {
        this._queueMessages.update(e => [toast, ...e])
        this.removeToastMessage(toast)
        return of()
      }
    });
  }

  /**
   * Metodo para remover un mensaje apartir de su indice
   * @param message Mensaje
   */
  private removeToastMessage(message : ToastMessage): void {
    this.toastQueue$.next({ toast: message,
      fn: (toast: ToastMessage) => {
        return timer(toast.time ?? 3000).pipe(
          tap(() => {
            this._queueMessages.update(e => e.filter(t => t.id !== toast.id));
          }),
          switchMap(() => of())
        );
      }
    });
  }

  /**
   * Metodo para generar UUID
   * @private
   */
  private generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}
