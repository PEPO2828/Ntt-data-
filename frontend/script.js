const boton = document.getElementById("boton");
const contenedor = document.getElementById("contenedor");

boton.addEventListener("click", async () => {

  const response = await fetch(
    "http://localhost:3000/api/personas"
  );

  const personas = await response.json();

  contenedor.innerHTML = "";

  personas.forEach(persona => {

    contenedor.innerHTML += `
      <div class="card">

        <img src="${persona.foto}">

        <h2>${persona.nombre}</h2>

        <p>Género: ${persona.genero}</p>

        <p>Ubicación: ${persona.ubicacion}</p>

        <p>Correo: ${persona.correo}</p>

        <p>Nacimiento: ${persona.nacimiento}</p>

      </div>
    `;

  });

});