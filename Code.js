
/**
 * ============================================================
 * ARCHIVO PAZ
 * Archivo principal
 * ============================================================
 */

function doGet() {

  return HtmlService
    .createTemplateFromFile("index")
    .evaluate()
    .setTitle("Archivo PAZ");

}

function include(nombre) {

  return HtmlService
    .createHtmlOutputFromFile(nombre)
    .getContent();

}

