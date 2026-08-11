const opiniones = [
    {
        nombre: "Faustino Choca",
        estrellas: 4,
        comentario: "Una experiencia increíble, el personal fue muy amable y las instalaciones excelentes.",
        imagen: "img/opinion1.png"
    },
    {
        nombre: "Mauro Piran",
        estrellas: 4,
        comentario: "Muy buena atención y comodidad. Volvería sin dudas.",
        imagen: "img/opinion2.png"
    },
    {
        nombre: "Lucia Gomez",
        estrellas: 3,
        comentario: "Estuvo bien, aunque esperaba un poco más por el precio.",
        imagen: "img/opinion3.png"
    },
    {
        nombre: "Carlos Rodriguez",
        estrellas: 5,
        comentario: "Perfecto en todo sentido, la mejor estadía que tuve en la costa.",
        imagen: "img/opinion4.png"
    }
];

function inicio()
{
    ocultarTodo();
    navegar();
    mostrarOpiniones();
    agregarEventos();
    menuHamburguesa();
}

inicio();

function ocultarTodo()
{
    let paginas = document.querySelectorAll(".page");
    for(let i = 0; i < paginas.length; i++)
    {
        paginas[i].style.display = "none";
    }
}

function navegar()
{
    let enlaces = document.querySelectorAll("nav a, .enlaces a");
    for(let i = 0; i < enlaces.length; i++)
    {
        enlaces[i].addEventListener("click", function(e)
        {
            e.preventDefault();
            ocultarTodo();
            let destino = this.getAttribute("data-target");
            document.getElementById(destino).style.display = "block";  
            if(destino === "lista")
            {
                listaReservas();
            }

            // Cierra el menú hamburguesa al navegar (mobile)
            document.querySelector("#btnMenu").classList.remove("activo");
            document.querySelector("#navPrincipal ul").classList.remove("abierto");
        })
    }
}

function agregarEventos()
{
    document.querySelector("#btnLogin").addEventListener("click", login);
}

function solicitarReserva()
{
    ocultarTodo();
    document.querySelector("#reservar").style.display = "block";
}

function listaReservas()
{
    let lista = obtenerReservas();
    if (lista.length <= 0){
        mostrarMensaje("No hay solicitudes actualmente", "#mensajeLista")
        return;
    }
    
    let tablaReservas = document.querySelector("#listaReservas");
    console.log("esto se ejecuta");
    let table = `
    <thead>
        <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Telefono</th>
                <th>Tipo Habitacion</th>
                <th>Cantida de huespedes</th>
                <th>Fecha inicio</th>
                <th>Fecha fin</th>
                <th>Comentarios</th>
        </tr>
    </thead>
    </tbody>`;
    for(let i = 0; i < lista.length; i ++)
    {
        let r = lista[i];
        table += `<tr>
                <td>${r.nombre}</td>
                <td>${r.email}</td>
                <td>${r.telefono}</td>
                <td>${r.tipoHabitacion}</td>
                <td>${r.cantHuespedes}</td>
                <td>${r.fechaInicio}</td>
                <td>${r.fechaFin}</td>
                <td>${r.comentarios}</td>
            </tr>`
    }
    table += `</tbody>`;
    tablaReservas.innerHTML = table;
}

function mostrarOpiniones()
{
    let div = document.querySelector("#listaOpiniones");
    console.log("Lista de opiniones se ejecuta");
    let lista = `<h1>Opiniones de nuestros clientes</h1>`;
    for(let i = 0; i < opiniones.length; i++)
    {
        let o = opiniones[i];
        lista += `<article>
            <figure>
                <img src="${o.imagen}"></img>
                <h3>${o.nombre}</h3>
                <span>${generarEstrellas(o.estrellas)}</span>
                <p>${o.comentario}</p>
            </figure>
        </article>`;
    }
    div.innerHTML = lista;
}

function generarEstrellas(cantidad)
{
    let llenas = "★".repeat(cantidad);
    let vacias = "☆".repeat(5 - cantidad);
    return llenas + vacias;
} 

function login()
{
    
    let user = document.querySelector("#txtUsuario").value;
    let password = document.querySelector("#txtPassword").value;
    if(user === "admin" && password === "hotel")
    {
        mostrarMensaje("Inicio de sesion correcto. ", "#mensajeLogin");
        document.querySelector("#btnLista").style.display = "block";
        setTimeout(() => {
            document.querySelector('nav a[data-target="home"]').click();
        }, 500);
        return;
    }
    else
    {
        mostrarMensaje("Credenciales ingresadas no son correctas. ", "#mensajeLogin");
        return;
    }
    
}


function menuHamburguesa()
{
    let btnMenu = document.querySelector("#btnMenu");
    let listaNav = document.querySelector("#navPrincipal ul");

    btnMenu.addEventListener("click", function()
    {
        btnMenu.classList.toggle("activo");
        listaNav.classList.toggle("abierto");
    });
}

