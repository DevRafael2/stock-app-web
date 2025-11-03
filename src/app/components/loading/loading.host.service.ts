import { computed, Injectable, signal } from "@angular/core";

/**
 * Servicio host para loading
 */
@Injectable({
  providedIn: 'root'
})
export class LoadingHostService {
  /**
   * Señal que indica si debe mostrarse el input
   */
  private _show = signal(false);
  /**
   * Mensaje del loading si aplica
   */
  private _message = signal<string | null>(null);

  /**
   * Señal de lectura para propiedad show
   */
  readonly show = computed(() => this._show());
  /**
   * Señal de lectura para propiedad message
   */
  readonly message = computed(() => this._message());

  showLoading(message : string | null = null) {
    this._show.set(true);
    if(message != null)
      this.setMessage(message)
  }

  setMessage(newMessage : string) {
    this._message.set(newMessage)
  }

  hideLoading() {
    this._show.set(false)
    this._message.set(null)
  }
}
