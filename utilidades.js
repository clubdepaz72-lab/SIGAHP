/**
 * ============================================================
 * SIGAHP
 * Funciones de utilidad
 * ============================================================
 */

/**
 * Comprueba la conexión con la base de datos.
 */
function probarConexion() {

  const hoja = hojaUnidades();

  Logger.log("Conectado correctamente a la hoja: " + hoja.getName());

}