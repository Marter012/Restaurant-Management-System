# FrontEnd Store — estructura y sincronización

## Servicios

Las llamadas HTTP están separadas por dominio:

- `src/services/http/client.ts`: cliente Axios público, URL base y timeout.
- `src/services/store/storeService.ts`: configuración y estado público del comercio.
- `src/services/catalog/productService.ts`: catálogo y disponibilidad de ingredientes.
- `src/services/catalog/promotionService.ts`: promociones públicas.
- `src/services/customer/customerService.ts`: acceso, perfil, historial y reembolsos del cliente.
- `src/services/checkout/checkoutService.ts`: creación de órdenes y checkout de Mercado Pago.
- `src/services/publicApi.ts`: barrel de compatibilidad para imports antiguos.

## Tema visual

El Store usa el tema recibido en `configuration.theme` desde `GET /public/store`. Si el tema no llega, está incompleto o contiene valores CSS inválidos, aplica el tema predeterminado definido en `src/constants/defaultTheme.ts`.

El tema predeterminado coincide con los valores iniciales de `SettingsService.DEFAULT_STORE` del backend. Los colores recibidos se validan antes de aplicarse como variables CSS.

## Sincronización con Gestión

`src/hooks/useStore.ts` consulta automáticamente cada 12 segundos, y también al volver a enfocar la pestaña:

- `GET /public/store`: configuración, caja abierta y ventas online.
- `GET /public/products`: catálogo, stock y precios efectivos.
- `GET /public/promotions`: promociones habilitadas.
- `GET /public/unavailable-ingredients`: ingredientes no disponibles.

Los cambios de precios, productos, promociones, configuración visual y disponibilidad de ingredientes se aplican sin recargar la página. Los productos que ya están en el carrito o seleccionados también reciben el precio y los datos actualizados. Si un producto deja de estar disponible, el Store lo marca y bloquea el checkout hasta quitarlo del carrito.

Si cambia el estado de la caja o la habilitación de ventas online, se muestra un aviso bloqueante para actualizar la página. El catálogo sigue siendo explorable aunque la caja esté cerrada; el checkout permanece deshabilitado hasta que el backend confirme que hay caja abierta y ventas online habilitadas.

La sincronización actual usa polling HTTP cada 12 segundos. No es una conexión WebSocket instantánea; el cambio se detecta en el siguiente ciclo de consulta o al volver a la pestaña.

## Configuración

Configurar `VITE_API_URL` en el entorno local y en el proveedor de hosting con la URL base del backend. No incluir credenciales privadas en variables `VITE_*`, porque quedan expuestas al navegador.

## Verificación

El chequeo de TypeScript (`tsc -b`) se ejecutó correctamente sobre el código actualizado. La compilación Vite no pudo completarse en el entorno de revisión porque el `node_modules` incluido en el ZIP original no contenía el binding nativo de Rolldown para Linux; reinstalar dependencias en el entorno de destino con `npm ci` y ejecutar `npm run build`.
