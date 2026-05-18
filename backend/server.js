const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/api/personas", async (req, res) => {

  const response = await fetch(
    "https://randomuser.me/api/?results=10&inc=name,gender,location,email,dob,picture&noinfo"
  );

  const data = await response.json();

  const personas = data.results.map(persona => ({
    nombre: persona.name.first + " " + persona.name.last,
    genero: persona.gender,
    ubicacion: persona.location.city + ", " + persona.location.country,
    correo: persona.email,
    nacimiento: persona.dob.date.split("T")[0],
    foto: persona.picture.large
  }));

  res.json(personas);

});

app.listen(3000);