# PROYECTO FINAL — E-Commerce con Vue.js

---

| | |
|---|---|
| **Diplomado** | Diplomado en Fullstack Developer — Back End y Front End |
| **Módulo** | Módulo 5: Desarrollo Frontend con Vue.js y Vuex |
| **Docente** | Ing. Sergio Mijael Daza Mendoza |
| **Estudiante** | Ing. Angulo Heredia Luis Fernando |

---

Tema seleccionado: **E-Commerce (tienda online de calzado)**

Base inicial para proyecto final con:

- Vue 3 + Vite
- Vue Router
- Axios
- JSON Server Auth
- Rutas protegidas con token
- CRUD de categorias y productos
- Filtro y buscador
- Ruta dinamica de detalle de producto
- Catalogo tipo tienda con tarjetas de producto
- Mini carrito persistente con localStorage
- Vista de checkout demo para presentacion

## Cobertura de requisitos

1. Dos entidades relacionadas: `products` y `categories` con `categoryId`.
2. CRUD completo para ambas entidades (vistas protegidas): productos y categorias.
3. Filtro y buscador funcional en catalogo y gestion.
4. Ruta dinamica: `/products/:id`.
5. Variables de entorno: `VITE_API_URL`.
6. Consumo backend con Axios.
7. JSON Server Auth para login y registro.
8. Proteccion de rutas para usuarios autenticados.

## Requisitos

- Node.js 18+

## Instalacion

```bash
npm install
```

## Variables de entorno

Archivo [.env](.env):

```env
VITE_API_URL=http://localhost:3000/api
```

## Ejecutar backend mock (JSON Server Auth)

```bash
npm run server
```

Servidor API en: `http://localhost:3000`

Endpoints importantes:

- `POST /api/register`
- `POST /api/login`
- `GET/POST/PUT/DELETE /api/products`
- `GET/POST/PUT/DELETE /api/categories`

## Ejecutar frontend

```bash
npm run dev
```

Frontend en: `http://localhost:5173`

## Flujo sugerido

1. Abrir una terminal y ejecutar `npm run server`
2. Abrir otra terminal y ejecutar `npm run dev`
3. Entrar al frontend, registrarse y probar CRUD, filtro, buscador y detalle

## Evidencia visual

### 1) Login
![Login](docs/screenshots/01-login.png)

### 2) Registro con validaciones
![Registro validaciones](docs/screenshots/02-registro-validaciones.png)

### 3) Dashboard
![Dashboard](docs/screenshots/03-dashboard.png)

### 4) CRUD Productos
![CRUD Productos](docs/screenshots/04-productos-crud.png)

### 5) Detalle de producto (ruta dinamica)
![Detalle producto](docs/screenshots/05-producto-detalle.png)

### 6) CRUD Categorias
![CRUD Categorias](docs/screenshots/06-categorias-crud.png)

### 7) Bloqueo de eliminacion con relacion
![Bloqueo eliminar categoria](docs/screenshots/07-bloqueo-eliminar-categoria.png)

### 8) Rutas protegidas — redireccion a login
![Rutas protegidas](docs/screenshots/08-rutas-protegidas-login.png)

### 9) Tema sobrio (modo claro)
![Tema sobrio](docs/screenshots/09-tema-sobrio-dashboard.png)

### 10) Responsive movil — menu hamburguesa
![Responsive movil](docs/screenshots/10-responsive-movil.png)

## Checklist rapido de pruebas (para exponer)

- [ ] Me puedo registrar con datos validos.
- [ ] Si pongo correo invalido o contrasena invalida, el formulario muestra error.
- [ ] Puedo crear, editar y eliminar productos.
- [ ] Puedo crear, editar y eliminar categorias.
- [ ] No permite eliminar categoria con productos asociados.
- [ ] Filtro por categoria y buscador funcionan en productos/catalogo.
- [ ] La ruta `/products/:id` abre el detalle correcto.
- [ ] Si cierro sesion, las rutas privadas redirigen a login.
- [ ] El frontend consume API por `VITE_API_URL`.
- [ ] La UI se adapta bien en escritorio y movil.

Tip para demo:

1. Toma todas las capturas en escritorio (1366x768 o superior).
2. Agrega 1 captura en movil para evidenciar responsive.
