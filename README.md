# RUTA ONLINE

Plataforma ecommerce construida con Next.js, TypeScript, React, Tailwind CSS y SQLite/Prisma para desarrollo local.

## Inicio rapido

1. Instala dependencias: `npm install`.
2. Copia el entorno: `cp .env.example .env`.
3. Cambia `ADMIN_PASSWORD` y `AUTH_SECRET`.
4. Genera la base:
   - `npm run db:generate`
   - `npm run db:migrate`
   - `npm run db:seed`
5. Inicia: `npm run dev`.
6. Abre `http://localhost:3000`.

## Acceso administrativo

- Panel: `http://localhost:3000/admin`
- Login: `http://localhost:3000/admin/login`
- Desarrollo inicial: si no defines `ADMIN_PASSWORD`, la contrasena local es `ruta-admin-2026`.
- Nunca uses esa contrasena en produccion.

## Funciones disponibles

- Tienda publica, busqueda, novedades, ofertas y fichas de producto.
- Carrito persistente en el navegador.
- Checkout en Chile con CLP, direccion y metodos de prueba/transferencia.
- Creacion real de pedidos en SQLite.
- Validacion de stock, cupones, totales e idempotencia.
- Panel privado con resumen, productos y pedidos.
- Creacion de productos desde administracion.
- Datos demostrativos claramente identificados.

## Integraciones pendientes

No se activaron cobros reales ni conexiones externas. Debes proporcionar cuentas y credenciales autorizadas para Dropi, Mercado Pago, Webpay, correo, SII, transporte y hosting.

## Produccion

1. Revisa impuestos y obligaciones con asesoria chilena.
2. Cambia SQLite por PostgreSQL si necesitas despliegue multiusuario.
3. Configura `DATABASE_URL`, `ADMIN_PASSWORD` y `AUTH_SECRET`.
4. Configura HTTPS y el dominio mediante el proveedor autorizado.
5. Limpia los datos demostrativos y crea el catalogo real.
6. Configura pasarela oficial y valida webhooks.
7. Configura correo, respaldo y monitoreo.
