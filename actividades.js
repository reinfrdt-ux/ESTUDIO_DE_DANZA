// actividades.js - arma las cajitas desde diccionario.js
function renderizarActividades() {
  const contenedor = document.getElementById("contenedor-actividades");
  if (!contenedor || typeof ACTIVIDADES === "undefined") return;

  let html = "";

  for (const clave in ACTIVIDADES) {
    const act = ACTIVIDADES[clave];

    // No mostramos "Otra / Todavía no sé" como cajita
    if (clave === "otra") continue;

    const descripcion = `Para ${act.edades.join(" - ")} | Nivel: ${act.niveles.join(", ")}`;

    html += `
      <article class="cubo-actividad">
        <img src="img/actividades/${clave}.jpg" alt="${act.nombre}" onerror="this.src='img/actividades/default.jpg'">
       
        <div class="cubo-texto">
          <span class="categoria">${act.categoria}</span>
          <h3>${act.nombre}</h3>
          <p>${descripcion}</p>
          <p>🕒 ${act.horario}</p>
          <p>📍 ${act.sede}</p>
          <a href="contacto.html?actividad=${clave}" class="btn-inscribite">INSCRIBITE YA</a>
        </div>
      </article>
    `;
  }

  contenedor.innerHTML = html;
}

window.renderizarActividades = renderizarActividades;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderizarActividades);
} else {
  renderizarActividades();
}

 
