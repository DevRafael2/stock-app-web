/**
 * Modelo que representa dto de entrada para iniciar sesión
 */
export interface SignInRequest {
  /**
   * Email o telefono
   */
  email : string | null,
  /**
   * Contraseña del usuario
   */
  password : string | null
}
