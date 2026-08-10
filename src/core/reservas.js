document
  .querySelector("#btnReservar")
  .addEventListener("click", validarReserva);


  //si ya hay test, esta funcion va??
  
function validarReserva() {
  console.log("Esto se ejecuta. ");
  let nombre = document.querySelector("#txtNombre").value;
  let email = document.querySelector("#txtEmail").value;
  let telefono = document.querySelector("#txtTelefono").value;
  let tipoHabitacion = document.querySelector("#slcTipoHabitacion").value;
  let cantHuespedes = document.querySelector("#slcCantHuespedes").value;
  let fechaInicio = document.querySelector("#fechaDesde").value;
  let fechaFin = document.querySelector("#fechaHasta").value;
  let servicios = document.querySelector("#slcServicios").value;
  let comentarios = document.querySelector("#txtComentarios").value;
  if (!nombre) {
    mostrarMensaje("El nombre no puede ser vacio. ", "#mensajeReserva");
    return;
  }
  if(!validarTexto(nombre)){
    mostrarMensaje("El nombre no puede ser vacio:", "#mensajeReserva");
    return;
  }
  if (!email) {
    mostrarMensaje("El email no puede ser vacio. ", "#mensajeReserva");
    return;
  }
  if (email.length < 5 || email.length > 50) {
    mostrarMensaje(
      "La longitud del email debe ser de entre 5 y 50 caracteres. ",
      "#mensajeReserva",
    );
    return;
  }
  if (!emailValido(email)) {
    mostrarMensaje("El formato del email no es valido. ", "#mensajeReserva");
    return;
  }
  if (!telefono) {
    mostrarMensaje("El telefono no puede ser vacio. ", "#mensajeReserva");
    return;
  }
  if (!telefonoValido(telefono)) {
    mostrarMensaje(
      "El formato del telefono ingresado no es valido. ",
      "#mensajeReserva",
    );
    return;
  }
  if (!tipoHabitacion) {
    mostrarMensaje(
      "Selccione un tipo de habitacion valida. ",
      "#mensajeReserva",
    );
    return;
  }
  if (!cantHuespedes || cantHuespedes < 0 || cantHuespedes > 4) {
    mostrarMensaje(
      "Seleccione una cantidad de huespedes valida. ",
      "#mensajeReserva",
    );
    return;
  }
  if (!fechaInicio) {
    mostrarMensaje(
      "Se debe seleccionar una fecha de inicio para la reserva. ",
      "#mensajeReserva",
    );
    return;
  }
  if (!fechaFin) {
    mostrarMensaje(
      "Se debe seleccionar una fecha final para la reserva. ",
      "#mensajeReserva",
    );
    return;
  }
  let fechaActual = new Date();
  fechaActual.setHours(0, 0, 0, 0);
  let inicio = new Date(fechaInicio);
  let fin = new Date(fechaFin);
  if (inicio < fechaActual || fin < fechaActual) {
    mostrarMensaje(
      "La fecha de inicio/final no puede ser menor a la fecha actual. ",
      "#mensajeReserva",
    );
    return;
  }
  if (fechaInicio > fechaFin) {
    mostrarMensaje(
      "La fecha de inicio de la reservar no puede ser mayor a la fecha final. ",
      "#mensajeReserva",
    );
    return;
  }
  let reserva = {
    nombre: nombre,
    email: email,
    telefono: telefono,
    tipoHabitacion: tipoHabitacion,
    cantHuespedes: cantHuespedes,
    fechaInicio: fechaInicio,
    fechaFin: fechaFin,
    servicios: servicios,
    comentarios: comentarios,
  };
  confirmarReserva(reserva);
  mostrarMensaje("Reserva confirmada con exito. ", "#mensajeReserva");
}

function confirmarReserva(reserva) {
  let listaReserva = obtenerReservas();
  listaReserva.push(reserva);
  localStorage.setItem("reservas", JSON.stringify(listaReserva));
}

function obtenerReservas() {
  let lista = localStorage.getItem("reservas");
  if (lista == null) {
    return [];
  }
  return JSON.parse(lista);
}

function emailValido(email) {
  let tieneArroba = false;
  for (let i = 0; i < email.length; i++) {
    if (email[i] === "@") {
      if (tieneArroba) {
        return false;
      }
      tieneArroba = true;
    }
  }
  return tieneArroba;
}

function telefonoValido(telefono) {
  if (telefono.length > 9) {
    return false;
  }
  if(telefono.length <8){
    return false;
  }

  for (let i = 0; i < telefono.length; i++) {
    if (telefono[i] < "0" || telefono[i] > "9") {
      return false;
    }
  }
  return true;
}

function mostrarMensaje(mensaje, selector) {
  let div = document.querySelector(selector);
 
  div.textContent = mensaje;
  div.style.display = "block";
  if(selector != "#mensajeLista"){
 setTimeout(() => {
    div.style.display = "none";
  }, 4000);
  }
  
 
}

function validarTexto(texto){
  return texto.trim() !=="";
}



