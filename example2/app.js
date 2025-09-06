// Importamos los módulos 'http', 'os' y 'fs' (File System).
const http = require('http');
const os = require('os');
const fs = require('fs');
const path = require('path');

const port = 3000; // Puerto en el que se ejecutará el servidor.

/**
 * Crea y configura el servidor web.
 */
const server = http.createServer((req, res) => {
  // Obtenemos la fecha y hora actual en un formato legible.
  const now = new Date();
  const formattedTime = now.toLocaleString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  });

  // Obtenemos el nombre del host del sistema.
  const hostname = os.hostname();

  // Leemos el mensaje desde el archivo JSON.
  let welcomeMessage = 'Hola Underc0de (Default)'; // Mensaje por defecto
  try {
    const jsonPath = path.join(__dirname, 'mensaje.json');
    const rawdata = fs.readFileSync(jsonPath, 'utf8');
    const messageObj = JSON.parse(rawdata);
    if (messageObj && messageObj.message) {
      welcomeMessage = messageObj.message;
    }
  } catch (err) {
    console.error('Error al leer o parsear mensaje.json:', err);
    // Si hay un error, se usará el mensaje por defecto.
  }

  // Creamos el contenido HTML con CSS para el estilo oscuro.
  const htmlContent = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bienvenida - Node.js</title>
    <style>
        body {
            background-color: #121212;
            color: #e0e0e0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            padding: 20px;
            box-sizing: border-box;
        }
        .container {
            background-color: #1e1e1e;
            padding: 2em 3em;
            border-radius: 8px;
            border: 1px solid #333;
            text-align: center;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }
        h1 {
            font-family: 'Courier New', Courier, monospace;
            font-size: 3em;
            color: #bb86fc;
            margin-bottom: 0.5em;
            text-shadow: 0 0 5px #bb86fc, 0 0 10px #bb86fc;
        }
        .info {
            font-size: 1.1em;
            line-height: 1.6;
        }
        .info p {
            margin: 5px 0;
        }
        .info strong {
            color: #03dac6;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>${welcomeMessage}</h1>
        <div class="info">
            <p><strong>Hostname:</strong> ${hostname}</p>
            <p><strong>Hora:</strong> ${formattedTime}</p>
        </div>
    </div>
</body>
</html>
    `;

  // Establecemos la cabecera de la respuesta a 'text/html' con codificación UTF-8.
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });

  // Enviamos el contenido HTML como respuesta.
  res.end(htmlContent);
});

/**
 * Inicia el servidor para que escuche peticiones en el puerto especificado.
 */
server.listen(port, () => {
  console.log(`Servidor web corriendo en http://localhost:${port}/`);
  console.log('Abre tu navegador y visita esa dirección para ver el mensaje.');
  console.log('Presiona Ctrl + C para detener el servidor.');
});
