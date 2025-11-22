# Landing templates para pequeños negocios (React + Vite)

Este proyecto es una colección de landing pages reutilizables para distintos rubros (peluquería, gimnasio, estética y una distribuidora mayorista de cosméticos llamada **Distribuidora Molinero**).

La idea es tener una base en React que se pueda duplicar y adaptar rápido para distintos clientes, cambiando solo la configuración y algunos textos, sin tener que arrancar desde cero cada vez.

---

## Tecnologías usadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [react-router-dom](https://reactrouter.com/)
- CSS simple (sin framework pesado, para mantenerlo liviano y fácil de modificar)

---

## Estructura general del proyecto

Dentro de `src/` vas a encontrar:

- `main.jsx`: punto de entrada de la app, donde se monta `<App />` y se envuelve con `BrowserRouter`.
- `App.jsx`: define las rutas principales de la aplicación (home con el listado y cada landing).
- `components/LandingPage.jsx`: componente genérico de landing. Recibe una `config` y arma toda la página a partir de eso.
- `config/clientePeluqueria.js`: configuración para la landing de la peluquería.
- `config/clienteGimnasio.js`: configuración para la landing del gimnasio.
- `config/clienteEstetica.js`: configuración para la landing de estética.
- `config/clienteMolinero.js`: configuración para la distribuidora mayorista de cosméticos.

La gracia del proyecto está en separar el **componente** de la **configuración del cliente**.  
Si mañana hay que hacer una landing nueva, se agrega un archivo de config y una ruta, y listo.

---

## Cómo levantar el proyecto

1. Clonar el repo:

   ```bash
   git clone https://github.com/auguselipinali/landing-templates.git
   cd landing-templates
