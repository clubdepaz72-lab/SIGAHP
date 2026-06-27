/**
 * ============================================================
 * SIGAHP
 * Archivo principal de la aplicación
 * ============================================================
 */

/**
 * Punto de entrada de la aplicación web.
 */
function doGet() {
  return HtmlService
    .createTemplateFromFile("index")
    .evaluate()
    .setTitle("SIGAHP");
}

/**
 * Permite incluir archivos HTML.
 */
function include(nombreArchivo) {
  return HtmlService
    .createHtmlOutputFromFile(nombreArchivo)
    .getContent();
}