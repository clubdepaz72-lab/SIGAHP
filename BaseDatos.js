
/**
 * ============================================================
 * ARCHIVO PAZ
 * Base de datos
 * ============================================================
 */

const ID_BASE_DATOS = "1LGxD20znhHvbvDqE85wDtkonDaLMm8puRN-6po2C8a0";

/**
 * Devuelve la hoja Unidades.
 * Si no existe la crea.
 * Si existe pero está vacía, agrega los encabezados.
 */
function hojaUnidades(){

  const ss = SpreadsheetApp.openById(ID_BASE_DATOS);

  let hoja = ss.getSheetByName("Unidades");

  if(!hoja){

    hoja = ss.insertSheet("Unidades");

  }

  if(hoja.getLastRow() == 0){

    hoja.appendRow([
      "Código",
      "Tipo",
      "Título",
      "Contenido",
      "Observaciones",
      "Ubicación",
      "Archivista",
      "Fecha",
      "Estado"
    ]);

  }

  return hoja;

}

/**
 * Genera el siguiente código.
 */
function generarCodigoUnidad(){

  const hoja = hojaUnidades();

  const ultimaFila = hoja.getLastRow();

  if(ultimaFila == 1){

    return "AHP-000001";

  }

  const ultimoCodigo = hoja.getRange(ultimaFila,1).getValue();

  const numero = parseInt(
      ultimoCodigo.replace("AHP-","")
  ) + 1;

  return "AHP-" + numero.toString().padStart(6,"0");

}

/**
 * Guarda una unidad.
 */
function guardarUnidad(datos){

  const hoja = hojaUnidades();

  const codigo = generarCodigoUnidad();

  hoja.appendRow([

    codigo,

    datos.tipo,

    datos.titulo,

    datos.contenido,

    datos.observaciones,

    datos.ubicacion,

    datos.archivista,

    datos.fecha,

    datos.estado

  ]);

  return codigo;

}
