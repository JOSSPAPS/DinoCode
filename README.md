# Sitio web de DinoCode

Página estática desarrollada con HTML, CSS y JavaScript. El sitio utiliza exclusivamente el tema oscuro y presenta DinoCode como un lenguaje didáctico pensado para niñas y niños de 8 años en adelante.

## Probar localmente

1. Extrae la carpeta `dinocode_site`.
2. Abre `index.html` en un navegador moderno.

No requiere instalación ni servidor para la vista previa local.

## Publicar en GitHub Pages

1. Crea un repositorio público en GitHub.
2. Sube el contenido de esta carpeta a la raíz del repositorio.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.

## Añadir los manuales propios

La sección Documentación tiene dos espacios reservados. Para publicar los documentos:

1. Copia el PDF del manual técnico en `documentacion/` (por ejemplo, `manual-tecnico.pdf`).
2. Copia el PDF del manual de usuario en `documentacion/` (por ejemplo, `manual-usuario.pdf`).
3. En `index.html`, busca las dos tarjetas con las clases `document-card` dentro de `#documentacion`.
4. Sustituye el bloque `document-placeholder` de cada tarjeta por un enlace, por ejemplo:

   `<a class="button button-primary" href="documentacion/manual-tecnico.pdf" target="_blank" rel="noopener">Consultar manual técnico ↗</a>`

   Repite con `manual-usuario.pdf` en la segunda tarjeta.

No se incluyen manuales dentro de esta versión para que el equipo agregue sus documentos oficiales.

## Archivos principales

- `index.html`: contenido y estructura.
- `styles.css`: diseño visual, adaptable a móvil.
- `script.js`: menú móvil y botón para copiar ejemplos.
- `assets/logo.png`: logotipo.
- `assets/dinocode-ide-preview.webp`: captura del IDE proporcionada por el equipo.
- `descargas/DinoCodeIDE_Setup.exe`: instalador distribuido con el proyecto.
- `documentacion/`: carpeta destinada a los dos manuales.
