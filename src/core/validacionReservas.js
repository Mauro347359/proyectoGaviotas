function validacionReserva(
  nombre,
  email,
  telefono,
  tipoHabitacion,
  cantHuespedes,
  fechaInicio,
  fechaFin,
  servicios,
  comentarios,
) {
  /*Validamos campos vacios, con esapcio y null*/

  if (
    nombre == "" ||
    nombre == " " ||
    nombre == null ||
    email == "" ||
    email == " " ||
    email == null ||
    telefono == "" ||
    telefono == " " ||
    telefono == null ||
    tipoHabitacion == "" ||
    cantHuespedes == "" ||
    fechaInicio == "" ||
    fechaInicio == " " ||
    fechaInicio == null ||
    fechaFin == "" ||
    fechaFin == " " ||
    fechaFin == null
  ) {
    return false;
  }
  //validamos las fechas
  
  if(!validarFechas(fechaInicio, fechaFin)){
    return false;
  }

  //valido el mail
  if (!esEmailValido(email)) {
    return false;
  }
  return true;
}

function esEmailValido(email) {
  if (!email) {
    return false;
  }
  
  var tieneLongitudAdecuada = email.length >= 5 && email.length <= 50;
  if (!tieneLongitudAdecuada) {
    return false;
  }
  
  var tieneArroba = false;
  var tienePunto = false;
  var posicionArroba = -1;
  
  // Buscar @ y verificar que no esté al inicio o final
  for (var i = 1; i < email.length - 1; i++) {
    if (email[i] === '@') {
      if (tieneArroba) {
        return false; // Más de una @
      }
      tieneArroba = true;
      posicionArroba = i;
    }
  }
  
  if (!tieneArroba) {
    return false;
  }
  
  // Buscar punto después de @
  for (var i = posicionArroba + 2; i < email.length; i++) {
    if (email[i] === '.') {
      tienePunto = true;
      break;
    }
  }
  
  return tienePunto;
}

function validarFechas(fechaInicio, fechaFin){

  var f1 = parsearFecha(fechaInicio);
  var f2 = parsearFecha(fechaFin);

  if (!f1 || !f2) {
    return false;
  }

  if (f1 > f2) {
    return false;
  }

  var fechaHoy = new Date();
  fechaHoy.setHours(0, 0, 0, 0);

  if (f1 < fechaHoy || f2 < fechaHoy) {
    return false;
  }
  return true
}


function parsearFecha(valor) {
  if (typeof valor !== "string") return null;

  var limpio = valor.trim();
  if (limpio === "") return null;

  var partes = limpio.split("-");
  if (partes.length !== 3) return null;

  var year = Number(partes[0]);
  var month = Number(partes[1]);
  var day = Number(partes[2]);

  var fecha = new Date(year, month - 1, day); // hora LOCAL, no UTC

  if (isNaN(fecha.getTime())) return null;

  return fecha;
}

module.exports = validacionReserva;