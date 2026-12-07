# Agregador de RSS

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-137/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/ci.yml)

Lector de RSS que funciona por completo en el navegador: se añaden las direcciones de los feeds y la página reúne sus publicaciones en una sola lista, que se actualiza sola cada pocos segundos. Está hecho con JavaScript sin framework.

**Demo:** https://fullstack-javascript-project-137-tan.vercel.app

Para probarla, añade `https://lorem-rss.hexlet.app/feed`, un feed de ejemplo que publica una entrada nueva cada minuto.

![Lista de publicaciones y fuentes añadidas](docs/screenshots/feeds.png)

## Funcionalidades

- **Añadir feeds** por su URL, con varias fuentes a la vez.
- **Validación del formulario:** campo obligatorio, URL válida y sin feeds repetidos.
- **Errores con mensajes claros:** fallo de red o un recurso que no contiene un RSS válido.
- **Actualización automática:** cada 5 segundos se buscan publicaciones nuevas en todos los feeds.
- **Vista previa** de cada publicación en una ventana modal, con enlace al artículo completo.
- **Publicaciones leídas** marcadas con otro estilo.

| Vista previa                                                     | Validación                                                                 |
| ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| ![Vista previa de una publicación](docs/screenshots/preview.png) | ![Mensaje de error por una URL no válida](docs/screenshots/validation.png) |

## Stack

| Área                | Tecnologías                                                                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interfaz            | JavaScript, [Tailwind CSS](https://tailwindcss.com/) con [@tailwindcss/forms](https://github.com/tailwindlabs/tailwindcss-forms), `<dialog>` nativo |
| Estado              | [Valtio](https://valtio.dev/) (API vanilla)                                                                                                         |
| Datos               | [axios](https://axios-http.com/), proxy [All Origins](https://allorigins.hexlet.app/), `DOMParser`                                                  |
| Formulario y textos | [yup](https://github.com/jquense/yup), [i18next](https://www.i18next.com/)                                                                          |
| Herramientas        | [Vite](https://vite.dev/), oxlint, oxfmt, GitHub Actions                                                                                            |
| Despliegue          | [Vercel](https://vercel.com/)                                                                                                                       |

## Cómo está hecho

- **Estado, lógica y vista separados.** `src/app.js` cambia el estado (formulario, feeds, publicaciones, publicaciones leídas) y `src/view.js` se suscribe a ese estado y actualiza el DOM. Los manejadores de eventos nunca tocan el DOM directamente.
- **Parser puro.** `src/parser.js` convierte el XML en datos planos o lanza un error de formato; no sabe nada de la red ni de la interfaz.
- **Feeds de otros dominios.** El navegador no puede descargar un RSS de otro sitio por la política CORS, así que las peticiones pasan por el proxy All Origins.
- **Actualización sin solapamientos.** Cada comprobación empieza solo cuando terminó la anterior (`setTimeout` encadenado en lugar de `setInterval`), de modo que las respuestas lentas no se acumulan. Un feed que falla no detiene a los demás.
- **Mensajes traducibles.** yup devuelve claves de traducción y la vista las convierte en texto con i18next.

```text
index.html     estructura de la página
src/
  main.js      punto de entrada
  app.js       estado, validación, carga y actualización de feeds
  view.js      renderizado a partir del estado
  parser.js    RSS → datos
  locales/     textos de la interfaz
```

## Instalación

Requisitos: Node.js 22 o superior, npm y make.

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-137.git
cd fullstack-javascript-project-137
make install
```

## Uso

```bash
make develop   # servidor de desarrollo de Vite
make build     # compila la aplicación en dist/
make lint      # oxlint
make format    # oxfmt
```

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

Este repositorio es uno de los proyectos del programa [Desarrollo Fullstack con JavaScript](https://app.codica.la/programs/fullstack-javascript) de [Códica](https://app.codica.la/), una escuela de programación con práctica, apoyo de mentores y proyectos reales.
