# Agregador de RSS

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-137/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-137/actions/workflows/ci.yml)

Después del tercer proyecto, podrás trabajar con confianza con DOM, Vite, Tailwind CSS, AJAX, validaciones y desplegar proyectos.

Proyecto de aprendizaje de Códica: https://app.codica.la/programs/fullstack-javascript
Así debería funcionar: https://files.hexlet.app/a/yrmwcn

## Demo

Sitio publicado: [https://fullstack-javascript-project-137-tan.vercel.app](https://fullstack-javascript-project-137-tan.vercel.app)

## Stack

- JavaScript (promesas)
- [Vite](https://vite.dev/) (plantilla Vanilla)
- [Tailwind CSS](https://tailwindcss.com/) con [@tailwindcss/forms](https://github.com/tailwindlabs/tailwindcss-forms)
- [yup](https://github.com/jquense/yup) para validar el formulario
- [axios](https://axios-http.com/) y el proxy [All Origins](https://allorigins.hexlet.app/) para descargar los feeds
- `DOMParser` para parsear el RSS
- [i18next](https://www.i18next.com/) para los textos de la interfaz y los mensajes de yup
- [Valtio](https://valtio.dev/) (API vanilla) para el estado de la vista
- [oxlint](https://oxc.rs/) y oxfmt
- [Vercel](https://vercel.com/) para el despliegue

## Instalación

Requisitos: Node.js 22 o superior y npm.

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

[Códica](https://app.codica.la/) es una escuela de programación: programas de aprendizaje propios con práctica, apoyo de mentores y proyectos reales que quedan en su currículum. Este repositorio es uno de esos proyectos.
