# PROYECTO FINAL — E-Commerce con Vue.js

---

| | |
|---|---|
| **Diplomado** | Diplomado en Fullstack Developer — Back End y Front End |
| **Módulo** | Módulo 6: Desarrollo Frontend con Vue.js y Vuex |
| **Docente** | Ing. Sergio Mijael Daza Mendoza |
| **Estudiante** | Ing. Luis Fernando Angulo Heredia|

---

## Descripcion del proyecto

**VueStyle** es una tienda en linea de calzado desarrollada como proyecto final del modulo de Vue.js. Permite a los usuarios explorar un catalogo de productos, ver el detalle de cada uno, agregar al carrito y gestionar productos y categorias desde un panel de administracion protegido por autenticacion.

Tema seleccionado: **E-Commerce (tienda online de calzado)**

---

## Stack tecnologico

| Tecnologia | Version | Uso |
|---|---|---|
| Vue.js | 3.x | Framework principal (Composition API) |
| Vite | 5.x | Bundler y servidor de desarrollo |
| Vue Router | 4.x | Enrutamiento SPA y rutas protegidas |
| Axios | 1.x | Consumo de API REST |
| JSON Server Auth | — | Backend mock con JWT |
| localStorage | — | Persistencia de carrito y sesion |

---

## Funcionalidades implementadas

- **Autenticacion**: registro, login y logout con JWT (JSON Server Auth)
- **Rutas protegidas**: redireccion automatica a login si no hay sesion activa
- **CRUD Productos**: crear, editar, eliminar y listar productos con imagen, precio, stock y categoria
- **CRUD Categorias**: con validacion que impide eliminar una categoria que tenga productos asociados
- **Catalogo**: tarjetas de producto con buscador, filtro por categoria y boton de wishlist
- **Detalle de producto**: ruta dinamica `/products/:id` con galeria, especificaciones y rating
- **Carrito**: mini carrito persistente en localStorage con contador en header
- **Dashboard**: panel con metricas (total productos, categorias, usuarios)
- **Temas**: modo oscuro (Nocturno) y modo claro (Sobrio) con persistencia
- **Responsive**: menu hamburguesa animado, vistas adaptadas a movil y escritorio
- **Validaciones**: en tiempo real en formularios de registro, login, productos y categorias

---

## Cobertura de requisitos del modulo

| # | Requisito | Estado |
|---|---|---|
| 1 | Dos entidades relacionadas (`products` y `categories`) | ✅ |
| 2 | CRUD completo para ambas entidades (vistas protegidas) | ✅ |
| 3 | Filtro y buscador funcional en catalogo y gestion | ✅ |
| 4 | Ruta dinamica: `/products/:id` | ✅ |
| 5 | Variables de entorno: `VITE_API_URL` | ✅ |
| 6 | Consumo de backend con Axios | ✅ |
| 7 | JSON Server Auth para login y registro | ✅ |
| 8 | Proteccion de rutas para usuarios autenticados | ✅ |

---

## Repositorio

[https://github.com/luisfernandoAngulo28/Proyecto-Final---Vue-3](https://github.com/luisfernandoAngulo28/Proyecto-Final---Vue-3)

---

## Estructura del proyecto

```
proyecto_final_vue3/
├── public/
├── src/
│   ├── assets/          # Estilos globales
│   ├── components/      # Componentes reutilizables (forms, ui, layout)
│   ├── router/          # Definicion de rutas y guardas de navegacion
│   ├── services/        # Llamadas a la API (Axios)
│   ├── utils/           # Validadores y helpers
│   ├── views/           # Vistas principales
│   │   ├── HomeView.vue         # Catalogo publico
│   │   ├── LoginView.vue
│   │   ├── RegisterView.vue
│   │   ├── DashboardView.vue
│   │   ├── ProductsView.vue     # CRUD productos
│   │   ├── CategoriesView.vue   # CRUD categorias
│   │   └── ProductDetail.vue    # Ruta dinamica /products/:id
│   ├── App.vue
│   └── main.ts
├── db.json              # Base de datos mock (JSON Server Auth)
├── .env
└── package.json
```

---

## Rutas de la aplicacion

| Ruta | Vista | Protegida |
|---|---|---|
| `/` | Redirige a `/store` | Si |
| `/store` | Catalogo (HomeView) | Si |
| `/login` | Login | No (solo invitados) |
| `/register` | Registro | No (solo invitados) |
| `/products/:id` | Detalle producto | Si |
| `/checkout` | Checkout | Si |
| `/dashboard` | Panel principal | Si |
| `/products` | CRUD productos | Si |
| `/categories` | CRUD categorias | Si |

## Instalacion y ejecucion

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

Archivo `.env` (ya incluido):

```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Ejecutar backend mock (JSON Server Auth)

```bash
npm run server
```

API disponible en: `http://localhost:3000`

### 4. Ejecutar frontend

Abrir una segunda terminal:

```bash
npm run dev
```

Frontend disponible en: `http://localhost:5173`

---

## Credenciales de prueba

| Campo | Valor |
|---|---|
| Email | `demo@vuestyle.com` |
| Contraseña | `Demo123` |

> Tambien puedes registrar un nuevo usuario desde `/register`.

---

## Endpoints del API

- `POST /api/register`
- `POST /api/login`
- `GET/POST/PUT/DELETE /api/products`
- `GET/POST/PUT/DELETE /api/categories`

---

## Flujo de prueba recomendado

1. Ejecutar `npm run server` (terminal 1)
2. Ejecutar `npm run dev` (terminal 2)
3. Ir a `http://localhost:5173`
4. Iniciar sesion con las credenciales de prueba o registrarse
5. Explorar catalogo, filtrar productos, ver detalle
6. Ir al dashboard y probar CRUD de productos y categorias
7. Intentar eliminar una categoria que tenga productos (debe bloquearse)
8. Cerrar sesion e intentar acceder a `/dashboard` (debe redirigir a login)

---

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

## Checklist de criterios evaluados

- [x] Me puedo registrar con datos validos (email, contraseña fuerte, confirmacion).
- [x] El formulario muestra errores en tiempo real si los datos son invalidos.
- [x] Puedo crear, editar y eliminar productos.
- [x] Puedo crear, editar y eliminar categorias.
- [x] No permite eliminar una categoria que tenga productos asociados.
- [x] El filtro por categoria y el buscador funcionan en productos y catalogo.
- [x] La ruta `/products/:id` abre el detalle correcto del producto.
- [x] Al cerrar sesion, las rutas privadas redirigen a login.
- [x] El frontend consume la API por `VITE_API_URL` (variable de entorno).
- [x] La interfaz es responsive y funciona en movil y escritorio.
