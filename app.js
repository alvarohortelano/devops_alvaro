// Importamos express
const express = require("express");

// Creamos la aplicación
const app = express();

// Puerto donde correrá la app
const PORT = 3000;

// Ruta principal
app.get("/", (req, res) => {
  res.send("Hola desde Docker y Azure Pipelines 🚀");
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
