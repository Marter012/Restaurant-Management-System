# Integración del Front Store con Gestión y Backend

El Store es un cliente público del Backend de un comercio. No contiene credenciales administrativas ni accede directamente a MongoDB. Para cada instalación, se configura el origen de su Backend; el mismo dominio no queda fijado en el código.

## Configurar el Backend

En la carpeta `FrontEnd-Store`, copiá `.env.example` a `.env` para desarrollo local o a `.env.production` para compilar producción. Definí:

```env
VITE_API_URL=http://127.0.0.1:8001
VITE_API_WS_URL=
```

En producción, reemplazá la primera URL por el dominio HTTPS del Backend de ese comercio, por ejemplo `https://api.mi-comercio.com`. No agregues `/public`, `/ws` ni una barra final. El Backend debe permitir por CORS el dominio donde se publica el Store. Si `VITE_API_WS_URL` queda vacío, se deriva `/ws` y `https` se transforma en `wss`.

Estas variables se incorporan al compilar; si cambiás de Backend, volvé a compilar y desplegar el Store con la URL correspondiente.

## Acciones sincronizadas desde Gestión

El Store consulta estas rutas públicas del Backend:

| Datos o acción | Ruta | Efecto de Gestión |
| --- | --- | --- |
| Marca, tema, banner, estado de caja y ventas online | `GET /public/store` | Refleja la configuración de la tienda y habilita o bloquea la compra |
| Productos, precios, descuentos, destacados y disponibilidad | `GET /public/products` | Refleja altas, cambios, bajas, stock y selección del catálogo |
| Ingredientes temporalmente no disponibles | `GET /public/unavailable-ingredients` | Evita ofrecer ingredientes que Gestión marcó como agotados |
| Promociones habilitadas y selección de productos | `GET /public/promotions` | Refleja cambios de promociones y sus combos |
| Crear pedido pagado online | `POST /public/online-orders` | El Store envía `selected_promotion_ids`; el Backend valida que sigan disponibles y recalcula precios y descuentos. Mercado Pago procesa el cobro y el Backend convierte el pedido según el flujo de comandas existente |
| Datos e historial del cliente | `/public/customers/*` | Permite acceder a la cuenta, editar sus datos, ver compras y solicitar reembolso |

Las operaciones de Gestión emiten invalidaciones por WebSocket. El Store se suscribe sin autenticación administrativa, recibe únicamente el tipo de recurso y vuelve a consultar la API pública. La conexión usa `wss://` en producción, ping y reconexión automática. La API vuelve a validar las ventas, los productos y las promociones al confirmar el pedido; ocultar o deshabilitar una compra en el navegador no sustituye esa validación. El Backend conserva compatibilidad: si un Store anterior no envía `selected_promotion_ids`, aplica su cálculo anterior.

Los pedidos por WhatsApp se mantienen como canal separado: abren la conversación con el detalle preparado y no crean por sí solos una comanda administrativa.

## Ejecutar en Windows

Requisitos: Node.js 22.12 o posterior y el Backend iniciado en el puerto configurado.

```powershell
Copy-Item .env.example .env
npm ci
npm run dev
```

Abrí `http://localhost:5174`. Para producción:

```powershell
npm ci
npm run build
```

Publicá el contenido de `dist`. La configuración `vercel.json` permite cargar directamente las rutas de la aplicación en Vercel; en otros servidores hay que configurar el fallback de rutas a `index.html`.

## Separación por comercio

Cada cliente debe usar su propio Backend, base de datos y dominio configurado en el build del Store. No se deben compartir bases de datos ni credenciales entre comercios. El Store usa solo rutas públicas y una sesión individual de cliente para la cuenta; no usa el token administrativo ni el token de Print Agent.
