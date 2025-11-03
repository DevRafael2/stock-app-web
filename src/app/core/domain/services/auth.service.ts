import { inject, Injectable, signal } from "@angular/core";
import { jwtDecode } from "jwt-decode";

/**
 * Servicio de autenticación
 */
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  /**
   * Indica si se ha definido una sesión
   */
  isLogginDefined = signal<boolean>(true);
  /**
   * Key en localstorage del token
   */
  private readonly KEY_TOKEN = "user-token"
  /**
   * Key del usuario
   */
  private readonly KEY_USER_NAME = "user-name"

  /**
   * Metodo para saber si existe un usuario autenticado
   * @returns Retorna true si existe un usuario autenticado
   */
  isAuthenticated() : Boolean {
    const localToken = localStorage.getItem(this.KEY_TOKEN)

    if(localToken == null || localToken == "")
      return false;

    return true;
  }

  /**
   * Metodo para autenticar un usuario
   * @param token Token del usuario
   */
  signIn(token: string) {
    try {
      const payload : any = jwtDecode(token)
      localStorage.setItem(this.KEY_TOKEN, token)
      localStorage.setItem(this.KEY_USER_NAME, payload.userName)
    } catch (error) {
      // TODO: Logica si el token no es valido, indefinida de momento
    }
  }

  /**
   * Metodo para obtener token del usuario
   * @returns Retorna token o null
   */
  getToken() : string | null {
    return localStorage.getItem(this.KEY_TOKEN)
  }

  /**
   * Metodo para obtener id del usuario
   * @returns Retorna id del usuario autenticado, null si no hay token
   */
  getUserId() : number | null {
    try {
      const localToken = localStorage.getItem(this.KEY_TOKEN)

      if(localToken == null || localToken == "")
        return null;

      const payload : any = jwtDecode(localToken)
      return payload.userId as number;

    } catch (error) {
      return null;
    }
  }

  /**
   * Metodo para obtener token del usuario autenticado
   * @returns Retorna token o null
   */
  getUserName() : string | null {
    return localStorage.getItem(this.KEY_USER_NAME)
  }

  /**
   * Metodo para cerrar sesión
   */
  logout() {
    localStorage.removeItem(this.KEY_TOKEN)
    localStorage.removeItem(this.KEY_USER_NAME)
  }
}
