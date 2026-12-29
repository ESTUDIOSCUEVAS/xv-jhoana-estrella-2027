# Jhoana Estrella · Mis XV años

Descomprime el ZIP y sube su contenido a la raíz del repositorio. El archivo index.html debe quedar en el primer nivel. Usa un repositorio privado si quieres conservar el acceso restringido al material.

## Vista previa

La portada principal es la demostración individual. Agrega `?familia` al final de la URL para probar cuatro pases. En ambas muestras el QR se marca sin validez. GitHub Pages permite visualizar las muestras, pero no ejecuta el servidor.

## Confirmaciones reales en Cloudflare Pages

1. Conecta el repositorio a Pages como sitio estático, sin comando de compilación y con el directorio raíz como salida. Conserva _worker.js.
2. Crea una base D1 vacía. Ejecuta una vez el contenido de esquema.sql en su consola.
3. En la configuración de Pages enlaza la base D1 con el nombre DB. Agrega ADMIN_KEY como secreto de producción con una clave larga, aleatoria y privada. Nunca escribas esa clave en el repositorio.
4. Vuelve a desplegar. Abre la dirección del sitio con `?panel` al final. Introduce la clave, escribe el nombre, los pases y la forma de la dedicatoria. Copia el enlace que se genera para cada invitación.
5. Prueba un enlace y confirma asistencia. El QR abre la verificación del pase en el mismo sitio y requiere la clave del organizador. Verifica vigencia y cantidad, sin descontar entradas. El invitado puede cambiar su respuesta desde su enlace privado.

Esta exportación inicia con una base nueva. No incluye registros, claves ni enlaces privados del sitio anterior. Publicar en otro dominio no conserva sus restricciones de acceso.
