5) Registrar el webhook programáticamente desde tu entorno:

    - Configura `WOMPI_PRIVATE_KEY` y `WOMPI_WEBHOOK_SECRET` en `backend/.env`.
    - Ejecuta:

       ```bash
       npm run register-webhook -- https://abcd1234.ngrok.io/webhooks/wompi
       ```

    - El script intentará crear el webhook en la API de Wompi usando tu `WOMPI_PRIVATE_KEY`.

Configurar y probar webhooks de Wompi (local)

1) Exponer tu backend local (opcional, para pruebas desde Wompi):

   - Configura `NGROK_AUTH_TOKEN` en tu `backend/.env` o en tu entorno:

     NGROK_AUTH_TOKEN="<tu_authtoken_ngrok>"

   - Inicia el túnel con el script incluido:

     npm run ngrok:start

   - Copia la URL pública (ej: https://abcd1234.ngrok.io) y en el dashboard de Wompi configura el webhook a:

     https://abcd1234.ngrok.io/webhooks/wompi

2) Variables de entorno (añade a `backend/.env`):

   WOMPI_PRIVATE_KEY="<tu_key>"
   WOMPI_WEBHOOK_SECRET="<tu_secret>"

   - Si `WOMPI_PRIVATE_KEY` no está configurada, el servicio simula respuestas para desarrollo.
   - Si `WOMPI_WEBHOOK_SECRET` está configurada, el webhook validará la firma HMAC sha256.

3) Enviar un webhook de prueba localmente:

   Desde la carpeta `backend` ejecuta:

   ```bash
   npm run send-webhook-test -- http://localhost:3333/webhooks/wompi sim_12345
   ```

   O con la URL pública de ngrok:

   ```bash
   npm run send-webhook-test -- https://abcd1234.ngrok.io/webhooks/wompi sim_12345
   ```

4) Flujo recomendado:

   - Crear transacción en `/transactions` (backend), llamar a Wompi para crear la transacción externa.
   - Wompi llamará al webhook configurado cuando el estado cambie; el webhook actualizará la transacción en la base de datos y disminuirá stock.
