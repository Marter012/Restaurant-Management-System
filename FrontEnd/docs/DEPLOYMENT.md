# MAG Print Agent universal — despliegue

## Contrato común de los tres proyectos

El Backend expone `POST /print-agents/pairing-codes` para administradores y `POST /print-agents/enroll` para el canje inicial. Gestión solicita el código de 10 dígitos y lo muestra una sola vez. El Backend guarda solamente su SHA-256, lo vence en 5 minutos y permite un único canje. El canje emite `device_id` y `device_token` aleatorios; guarda el hash del token y devuelve el secreto una sola vez.

El agente guarda `{backend_url, device_id, device_token}` cifrado mediante Windows DPAPI. Deriva el socket como `wss://<host>/ws` y envía el primer mensaje JSON:

```json
{"type":"REGISTER_PRINT_SERVER","device_id":"…","device_token":"…"}
```

El Backend busca un dispositivo `active`, compara SHA-256 en tiempo constante y responde `PRINT_AGENT_REGISTERED`. Tras el alta, el agente publica `PRINT_STATUS` cada 15 segundos. Gestión mantiene una conexión autenticada por JWT; envía `PRINT_AGENT_REQUEST` con `request_id`, `device_id`, `action` y `payload`. El Backend solo reenvía comandos al socket del dispositivo solicitado, y comprueba que el resultado `PRINT_AGENT_RESULT` vuelva desde ese dispositivo antes de responder `PRINT_AGENT_RESPONSE` al solicitante. Las acciones permitidas son las mismas que en el agente actual. La conexión WSS incluye TLS, keepalive y reintento automático.

Cada cliente debe desplegar su propia instancia de Backend y Frontend y usar su propia base de datos MongoDB (`MONGO_DB_NAME`). Los códigos, agentes y credenciales se guardan en esa base y el broker WebSocket vive dentro de esa instalación. No compartas una base entre clientes.

## Variables de entorno

### Backend

Copiá `BackEnd/.env.example` a `.env` y configurá:

- Requeridas: `MONGO_URL`, `MONGO_DB_NAME`, `SECRET_KEY`, `INITIAL_ADMIN_USERNAME`, `INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_PASSWORD`.
- Por instalación/origen: `APP_ENV`, `FRONTEND_URL`, `STORE_FRONTEND_URL`, `PUBLIC_API_URL`.
- Opcionales según integraciones: `CLOUDINARY_*`, `MERCADOPAGO_ACCESS_TOKEN`, `MAILERSEND_*`, `OTP_PROVIDER`, `VAPID_*`.
- `PRINT_AGENT_TOKEN` no existe ni debe configurarse.

Usá un nombre de base distinto por cliente. `FRONTEND_URL` y `STORE_FRONTEND_URL` aceptan varios orígenes separados por coma.

### Frontend de Gestión

Copiá `FrontEnd/.env.example` a `.env.production` y completá `VITE_API_URL` con el origen HTTPS del Backend. `VITE_API_WS_URL` es opcional; si se omite se deriva como `wss://<host>/ws`. `VITE_CLOUDINARY_CLOUD_NAME` solo hace falta para la integración de imágenes.

### MAG Print Agent

No requiere variables de entorno. En el primer inicio abre la página `http://127.0.0.1:8000/setup` automáticamente. El secreto DPAPI, las bases de datos locales y los logs se guardan en `%LOCALAPPDATA%\MAG\PrintAgent`; no se necesitan permisos de administrador para crearlos. El instalador universal no contiene dominios, tokens ni credenciales.

## Despliegue y prueba de vinculación

1. Desplegá Backend y Gestión para un cliente; usa una DB exclusiva y sirve Backend por HTTPS.
2. Construí Gestión con `VITE_API_URL` apuntando a ese Backend y desplegala en el origen declarado en `FRONTEND_URL`.
3. Iniciá el Backend y verificá `/docs`; deben aparecer las rutas `print-agents`.
4. Ejecutá MAG Print Agent. En el primer inicio se abre la página de vinculación en el navegador; si no aparece, visitá `http://127.0.0.1:8000/setup`. El agente mostrará un aviso si el puerto local 8000 está ocupado. Generá el código desde **Configuración → Impresión → Print Agents vinculados** y canjealo allí.
5. Confirmá que Gestión muestra el dispositivo conectado. Seleccionalo y verificá estado, prueba de impresión e historial.
6. Probá desconectar/reconectar, revocar y eliminar. La revocación debe impedir que el dispositivo autentique otra vez.

## Crear el instalador universal en Windows

En un Windows x64 con Python, instalá `PrintAgent/requirements-build.txt` e Inno Setup 6. Ejecutá `PrintAgent/build_installer.ps1`. Entrega `dist/Output/MAG-PrintAgent-Setup.exe`; `PrintAgent.iss`, `PrintAgent.spec` y el script de build son las fuentes reproducibles. La compilación del instalador requiere Windows y la herramienta ISCC de Inno Setup.

## Límites operativos

El broker WebSocket actual es memoria local por proceso. Desplegá cada Backend con un solo proceso worker o añadí un broker compartido antes de escalar a varios workers/instancias; en caso contrario, una solicitud puede llegar a un worker que no mantiene el socket del dispositivo. El motor local de impresión permanece sin cambios en sus rutas de ESC/POS, USB, red e impresión Windows.

En la primera ejecución del Backend actualizado, la inicialización migra automáticamente el índice MongoDB de `store_customers.token_hash` a una variante única y dispersa. Esto resuelve índices creados por versiones previas; no borres colecciones ni datos para corregir un conflicto de opciones.

En Gestión → Store hay pestañas **Configuración** y **Clientes**. La lista de Clientes consolida números encontrados en cuentas y pedidos, incluidos pedidos como invitado; los endpoints requieren sesión de administrador. El botón **Eliminar cuenta** del Store borra el perfil y desvincula sus pedidos, pero conserva esos documentos y su información histórica.
