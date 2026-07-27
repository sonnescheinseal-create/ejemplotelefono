# Mobile Payment Shop SPA

Demo fullstack de e-commerce con frontend en React y backend en NestJS.

## Contenido del repositorio

- `frontend/`: aplicación React + Redux Toolkit + Vite.
- `backend/`: API NestJS + Prisma + SQLite + integración con Wompi sandbox.
- `backend/tools/seed_products.js`: script para cargar 10 productos de muestra.
- `backend/tools/start_ngrok.js`: script opcional para exponer backend con ngrok.
- `backend/tools/register_wompi_webhook.js`: script de registro de webhook Wompi.

## Arquitectura

- Frontend: React 18, Vite, Redux Toolkit, rutas con React Router.
- Backend: NestJS, Prisma ORM, SQLite, separación de capas de productos, transacciones y webhooks.
- Pago: integración con Wompi sandbox en `backend/src/payments/wompi.service.ts`.
- Seed: los productos se cargan al iniciar el backend y también se puede ejecutar `npm run seed`.

## Modelo de datos

### Product
- `id`: identificador único
- `name`: nombre del producto
- `description`: descripción corta
- `price`: precio en COP
- `imageUrl`: URL de imagen
- `stock`: unidades disponibles

### Transaction
- `id`: identificador único
- `productId`: producto comprado
- `quantity`: cantidad
- `amount`: valor total calculado
- `status`: estado de la transacción (`PENDING`, `PROCESSING`, `SUCCESS`, `FAILED`)
- `externalId`: id externo de Wompi o simulación
- `deliveryInfo`: datos de envío en JSON
- `createdAt`, `updatedAt`

## Instrucciones de ejecución

### Backend
```bash
cd backend
npm install
npm run seed
npm run start:dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Endpoints principales
- `GET /api/products`
- `POST /api/transactions`
- `POST /api/transactions/:id/pay`
- `POST /api/webhooks/wompi`

## Integración con Wompi

- El servicio Wompi se encuentra en `backend/src/payments/wompi.service.ts`.
- Si no se configura `WOMPI_PRIVATE_KEY`, el backend simula el pago localmente y muestra el mensaje de intento de conexión.
- El modal de pago informa si se intentó conectar a Wompi o si se usó simulación.

## Cobertura de pruebas

- Backend: 32.17% de cobertura actual.
- Frontend: 56.98% de cobertura actual.

> Nota: la implementación actual requiere más tests para alcanzar el objetivo de `>80%`.

## Resumen del estado actual

- Catálogo ampliado a 10 productos.
- Se muestra en el frontend que se intentó conectar a Wompi.
- El repositorio local ha sido inicializado y preparado para subir al remoto.
