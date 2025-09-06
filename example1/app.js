// Importamos el módulo 'os' para obtener información del sistema operativo, como el nombre del host.
const os = require('os');

/**
 * Función principal que se ejecuta al iniciar el script.
 * Muestra un mensaje de bienvenida en la consola con detalles del sistema.
 */
function main() {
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

  // Mensaje de bienvenida con arte Unicode/ASCII.
  const welcomeMessage = `
===================================================================
                  Bienvenido a la App de Node.js
===================================================================

  Información del Host:
  ---------------------
  > Hostname: ${hostname}
  > Hora    : ${formattedTime}

===================================================================
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░▒▒░░░░░▒▒░░▒▒░░░░░▒▒░░▒▒▒▒▒▒▒░░░░░░▒▒▒▒▒▒▒░░▒▒▒▒▒▒▒░░░░░░░▒▒▒▒░░░░░░░+++++░░░░▒▒▒▒▒▒▒░░░░░░▒▒▒▒▒▒▒░
▒██░░░░░██░░████░░░██░░██░░░░███▓░███░░░░░░░░███░░░░███░███░░░░███░#***░░░#**░▓██░░░░▓██░░███░░░░░░░
▒██░░░░░██░░██████░██░░██░░░░░██▓░█████████▓░██████████░███░░░░░░░░#*#░#**#*#░▓██░░░░░██░░█████████░
▒██░░░░███░░██░░░████░░██░░░░░██▓░███░░░░░░░░███░░███░░░███░░░░███░#*#░░░░#*#░▓██░░░░░██░░██░░░░░░░░
░████████░░▓██░░░░███░░████████▓░░░█████████░███░░░░███░░████████░░░########░░█████████░░░░████████░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░

===================================================================
`;

  // Imprimimos el mensaje completo en la consola.
  console.log(welcomeMessage);
}
// Ejecutamos la función principal.
main();
