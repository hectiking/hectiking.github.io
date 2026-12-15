# hectiking — Portafolio

Portafolio personal estático con mi retrato, proyectos, dos ejercicios interactivos y un formulario de contacto. Construido con HTML, CSS y JavaScript, sin paso de build.

[Ver la demo](https://hectiking.github.io/)

| Tema claro | Tema oscuro |
| --- | --- |
| ![Portafolio en tema claro](assets/preview.png) | ![Portafolio en tema oscuro](assets/preview-dark.png) |

## Qué incluye

- Página de inicio con nombre, frase, retrato y enlace a GitHub.
- Sección de proyectos con dos proyectos y dos ejercicios.
- **[Lista de tareas](https://hectiking.github.io/ejercicios/lista-tareas.html)**: añadir, completar, filtrar, eliminar y limpiar completadas. Persistencia con `localStorage`.
- **[Calculadora de propinas](https://hectiking.github.io/ejercicios/calculadora-propinas.html)**: importe, porcentaje ajustable, número de personas, total y pago por persona. Importes en CUP.
- Botón único de apariencia en el header: negro con luna en tema claro y naranja con sol en oscuro. La elección se guarda y, sin elección previa, se respeta el tema del sistema.
- Botones sólidos negros con hover naranja (`#ff5722`) y esquinas de 4 px, a juego con el retrato; en tema oscuro pasan a naranja.
- Todos los botones de los ejercicios (filtros, presets y restablecer) comparten las esquinas de 4 px.
- Las acciones que abren GitHub se llaman igual en todo el sitio: «Ver código».
- Enlaces de navegación, proyectos, contacto y pie con hover naranja (`#ff5722`), también en tema oscuro.
- Formulario de contacto conectado a Formspree, con validación nativa y estado de envío.
- SEO básico: `robots.txt`, `sitemap.xml`, URLs canónicas y datos estructurados `Person`/`WebSite`.
- Diseño responsive probado en 375 px, 768 px y 1280 px.
- Accesibilidad básica: HTML semántico, skip link, foco visible, `aria-live` y respeto por `prefers-reduced-motion`.

## Stack

- HTML5
- CSS moderno, con custom properties y media queries
- JavaScript vanilla
- Fuentes autoalojadas: Fraunces y Archivo
- Formspree para el formulario
- GitHub Pages para el deploy

No hay dependencias, frameworks ni proceso de compilación.

## Estructura

```text
portafolio/
├── index.html
├── ejercicios/
│   ├── lista-tareas.html
│   └── calculadora-propinas.html
├── assets/
│   ├── styles.css
│   ├── main.js
│   ├── ejercicios.css
│   ├── lista-tareas.js
│   ├── calculadora-propinas.js
│   ├── tema.js
│   ├── fonts/
│   │   ├── archivo-latin-wght-normal.woff2
│   │   └── fraunces-latin-full-normal.woff2
│   ├── favicon.svg
│   ├── retrato.webp
│   ├── preview.png
│   └── preview-dark.png
├── .nojekyll
├── robots.txt
├── sitemap.xml
└── README.md
```

## Ejecutar localmente

Desde la raíz del proyecto:

```bash
python3 -m http.server 4173
```

Luego abre [http://localhost:4173](http://localhost:4173).

También puedes abrir `index.html` directamente en el navegador, aunque un servidor local reproduce mejor las rutas y el formulario.

## Deploy

El sitio se publica en GitHub Pages desde la rama `main`:

- Repositorio: [hectiking/hectiking.github.io](https://github.com/hectiking/hectiking.github.io)
- URL: [https://hectiking.github.io/](https://hectiking.github.io/)

Para actualizarlo:

```bash
git add .
git commit -m "Actualiza el portafolio"
git push origin main
```

GitHub Pages vuelve a publicar automáticamente.

## Contacto

El formulario usa Formspree. Si prefieres escribir directamente, puedes encontrarme en [GitHub](https://github.com/hectiking) y [Telegram](https://t.me/hectiking).

## Notas

- Las tareas de la demo se guardan solo en el navegador donde se usan.
- La calculadora no envía datos: todos los cálculos ocurren en el cliente.
- El tema elegido se guarda en `hectiking.theme` dentro de `localStorage`.
- La sección de trabajo puede crecer con nuevos proyectos y ejercicios.
