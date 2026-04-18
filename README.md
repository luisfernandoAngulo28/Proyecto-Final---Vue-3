# Proyecto Final Vue 3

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

## Capturas sugeridas para entrega

1. Login: pantalla de acceso con validaciones visibles.
2. Registro: formulario con mensaje de error o confirmacion.
3. Dashboard: tarjetas de metricas y acciones principales.
4. Productos: tabla con filtro por categoria y buscador activos.
5. Producto detalle: vista completa con precio, rating, imagenes y especificaciones.
6. Categorias: CRUD mostrando crear, editar y eliminar.
7. Rutas protegidas: intento de acceso sin sesion redirigiendo a entrada.
8. Tema sobrio: misma pantalla del dashboard con el modo sobrio activado.

Tip para demo:

1. Toma todas las capturas en escritorio (1366x768 o superior).
2. Agrega 1 captura en movil para evidenciar responsive.
