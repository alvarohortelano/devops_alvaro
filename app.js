// Importamos express
const express = require("express");

// Creamos la aplicación
const app = express();

// Puerto
const PORT = 3000;

// Ruta principal con HTML estilizado
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Docker + Azure Pipelines</title>

      <style>
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #f8fafc;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }

        .container {
          text-align: center;
          padding: 40px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.05);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
          backdrop-filter: blur(10px);
          max-width: 600px;
        }

        h1 {
          font-size: 2.2rem;
          margin-bottom: 10px;
          color: #38bdf8;
        }

        p {
          font-size: 1.1rem;
          color: #cbd5e1;
        }

        .badge {
          display: inline-block;
          margin-top: 15px;
          padding: 6px 12px;
          background: #22c55e;
          border-radius: 999px;
          font-size: 0.9rem;
          color: #0f172a;
          font-weight: bold;
        }

        footer {
          margin-top: 20px;
          font-size: 0.8rem;
          color: #94a3b8;
        }
      </style>
    </head>

    <body>
      <div class="container">
        <h1>🚀 Servidor Node.js en Docker</h1>
        <p>Desplegado con Azure Pipelines y Express</p>
        <div class="badge">ONLINE</div>

        <footer>
          API funcionando correctamente en puerto ${PORT}
        </footer>
      </div>
    </body>
    </html>
  `);
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
