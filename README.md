# Stack Studio

Demo interactiva de navegación por stacks con [@certainbore/vue-router-app](https://www.npmjs.com/package/@certainbore/vue-router-app), Vue 3 y Vue Router 4.

## Requisitos

- Node.js 24 y npm.
- Git para clonar el repositorio.

## Instalación

Clona este repositorio desde el botón **Code** de GitHub y abre una terminal en la carpeta del proyecto. Después ejecuta

```sh
npm ci
npm run dev
```

Abre en el navegador la URL local que muestra Vite. La biblioteca se instala desde npm y no requiere clonar ni compilar su repositorio.

## Explorar la demo

- Abre el catálogo y un producto. Incrementa su contador, navega a otro producto y regresa al primero para observar la reutilización de la vista.
- Cambia entre Catálogo y Actividad para recuperar el último hijo de cada padre.
- En Laboratorio prueba los modos web y auto, ejecuta escenarios y cambia el límite de caché.
- Abre el acceso desde Inicio para explorar una ruta independiente.
- Consulta el inspector para ver los stacks, las vistas en caché y los eventos de navegación.

El modo inicial es native para probar los stacks en el navegador. Auto selecciona web en un navegador convencional. La demo no incluye una aplicación móvil ni un service worker.

## Compilar y previsualizar

```sh
npm run build
npm run preview
```

La compilación genera los archivos estáticos en `dist/`. Para alojar la demo en un servidor, configura la redirección de rutas desconocidas a `index.html` porque Vue Router usa historial web.

## Estructura

- `src/router.ts` configura las rutas y la navegación.
- `src/views/` contiene las pantallas.
- `src/state.ts` registra eventos y datos de demostración.
- `src/App.vue` contiene la interfaz principal.

## Biblioteca

Consulta el [paquete en npm](https://www.npmjs.com/package/@certainbore/vue-router-app) para ver su instalación y API.
