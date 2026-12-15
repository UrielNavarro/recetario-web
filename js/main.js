let cm = null;

const divPrincipal = document.getElementById("divPrincipal");

const contenidoInicial = divPrincipal.innerHTML;

async function cargarModuloMeals()
{
    let url = "modules/meals.html";

    let resp = await fetch(url);

    let contenido = await resp.text();

    divPrincipal.innerHTML = contenido;

    cm = await import('./meals.js');

    cm.inicializar();
}

function restaurarContenidoInicial()
{
    divPrincipal.innerHTML = contenidoInicial;
}