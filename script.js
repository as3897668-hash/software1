function cambiarTexto() {
    document.getElementById("texto-dinamico").innerText =
        "Gracias por visitarnos. Explora todo sobre el desarrollo de software aquí.";
}

function mostrarValoracion() {
    const valor = document.getElementById("rating").value;
    document.getElementById("valoracion").innerText = `Valoraste con ${valor} estrella(s).`;
}

function aceptarCookies() {
    document.getElementById("cookies").style.display = "none";
}

function buscar() {
  const query = document.getElementById("buscador").value.toLowerCase();
  const elementos = document.querySelectorAll("section, p, li, h1, h2, h3, h4, td, th, a, label, span, button");

  let encontrado = false;
  let primerElementoEncontrado = null;

  elementos.forEach((elem) => {
    elem.innerHTML = elem.innerHTML.replace(/<mark>(.*?)<\/mark>/gi, "$1");

    if (elem.textContent.toLowerCase().includes(query) && query !== "") {
      const texto = elem.textContent;
      const nuevoHTML = texto.replace(
        new RegExp(`(${query})`, "gi"),
        "<mark>$1</mark>"
      );
      elem.innerHTML = nuevoHTML;

      if (!encontrado) {
        primerElementoEncontrado = elem;
      }

      encontrado = true;
    }
  });

  if (encontrado && primerElementoEncontrado) {
    primerElementoEncontrado.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    alert("No se encontró ninguna coincidencia.");
  }
}


;
const textos = [
  "Bienvenido a nuestra página",
  "Explora todo sobre desarrollo de software",
  "Innovamos con tecnología de punta",
  "Contáctanos para tu próximo proyecto",
  "¡Gracias por visitarnos!"
];

let indiceTexto = 0;
const textoElemento = document.getElementById('texto-dinamico');

function cambiarTextoAutomatico() {
  indiceTexto = (indiceTexto + 1) % textos.length;
  textoElemento.innerText = textos[indiceTexto];
}

// Cambia texto cada 4 segundos
setInterval(cambiarTextoAutomatico, 4000);

document.getElementById("buscador").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    buscar();
  }
});
document.querySelectorAll("#tabla-clasificaciones tr").forEach(fila => {
  fila.addEventListener("click", () => {
    const imgSrc = fila.getAttribute("data-img");
    document.getElementById("imagen-clasificacion").src = imgSrc;
  });
});
document.getElementById("form-proyecto").addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombreProyecto").value;
  const cliente = document.getElementById("clienteProyecto").value;
  const anio = document.getElementById("anioProyecto").value;

  const tabla = document.getElementById("tabla-proyectos").querySelector("tbody");
  const fila = document.createElement("tr");

  fila.innerHTML = `
    <td>${nombre}</td>
    <td>${cliente}</td>
    <td>${anio}</td>
    <td><button onclick="eliminarFila(this)">Eliminar</button></td>
  `;

  tabla.appendChild(fila);

  // Limpiar el formulario
  this.reset();
});

function eliminarFila(boton) {
  const fila = boton.closest("tr");
  fila.remove();
}
document.getElementById("form-contacto").addEventListener("submit", function (e) {
  e.preventDefault(); // Evita que se envíe el formulario tradicionalmente

  // Puedes procesar los datos aquí si quieres (por ahora solo mostramos mensaje)
  const mensaje = document.getElementById("mensaje-enviado");
  mensaje.style.display = "block";

  // Opcional: Limpiar campos
  this.reset();

  // Ocultar mensaje después de unos segundos (opcional)
  setTimeout(() => {
    mensaje.style.display = "none";
  }, 4000);
});
function highlightText(container, search) {
  const regex = new RegExp(search, 'gi');
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);

  let node;
  while (node = walker.nextNode()) {
    const parent = node.parentNode;
    if (!regex.test(node.textContent) || parent.nodeName === 'SCRIPT' || parent.nodeName === 'STYLE') continue;

    const frag = document.createDocumentFragment();
    let lastIndex = 0;
    node.textContent.replace(regex, (match, offset) => {
      // Texto previo
      frag.appendChild(document.createTextNode(node.textContent.slice(lastIndex, offset)));
      // Texto resaltado
      const mark = document.createElement('mark');
      mark.textContent = match;
      frag.appendChild(mark);
      lastIndex = offset + match.length;
    });
    // Resto del texto
    frag.appendChild(document.createTextNode(node.textContent.slice(lastIndex)));
    parent.replaceChild(frag, node);
  }
}

function removeHighlights(container) {
  const marks = container.querySelectorAll('mark');
  marks.forEach(mark => mark.replaceWith(document.createTextNode(mark.textContent)));
}
  
