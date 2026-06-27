/**
 * ============================================================
 * SIGAHP
 * Configuración general del sistema
 * ============================================================
 */

/**
 * ID de la Base de Datos
 */
const DATABASE_ID = "1LGxD20znhHvbvDqE85wDtkonDaLMm8puRN-6po2C8a0";

/**
 * Abre la base de datos.
 */
function obtenerBase() {
  return SpreadsheetApp.openById(DATABASE_ID);
}

/**
 * Devuelve la hoja UNIDADES.
 */
function hojaUnidades() {
  return obtenerBase().getSheetByName("UNIDADES");
}