# Seguridad, cuentas y notificaciones PWA

## Cuentas de clientes del Store

- El acceso requiere teléfono y contraseña. Las contraseñas nuevas requieren 12 caracteres y se almacenan con el hash configurado en el Backend; nunca se devuelven al navegador.
- No hay SMS, OTP ni un proveedor externo de autenticación. Para evitar exponer pedidos, las cuentas antiguas que solo confiaban en el teléfono pierden su sesión y sus pedidos históricos no verificados se separan al establecer contraseña.
- Las sesiones duran como máximo 10 minutos, viven en `sessionStorage` y se invalidan al cambiar la contraseña. Cada solicitud de acceso y alta está limitada por IP e identidad.
- No se implementó recuperación automática de contraseña porque eso requeriría un canal de verificación. Ante pérdida de contraseña, el comercio debe verificar al titular fuera de la aplicación y seguir un procedimiento manual seguro en el Backend; nunca enviar una contraseña por chat o correo sin protección.
- No se vinculan pedidos por coincidencia de teléfono. Los pedidos disponibles en la cuenta deben tener el `customer_id` de esa cuenta.
- Si el cliente elige **Eliminar cuenta**, se elimina el perfil y se quita `customer_id` de sus pedidos; el comercio conserva los pedidos y el teléfono/nombre de compra como historial, visible solo en Gestión.

## Protección y límites

- Gestión usa tokens de sesión en `sessionStorage`; salir revoca el refresh token en el Backend. Al iniciar el Backend actualizado, las cuentas de Gestión existentes reciben una versión de autenticación nueva; por eso se debe volver a iniciar sesión tras el despliegue.
- En producción, usar HTTPS, MongoDB TLS, una `SECRET_KEY` aleatoria y distinta por instalación, contraseñas administrativas fuertes y acceso limitado a MongoDB/backups. El backend valida secreto del webhook de Mercado Pago cuando el proveedor está habilitado.
- Esta entrega no cifra cada campo de negocio en MongoDB. Para datos en reposo, habilitar cifrado administrado por el proveedor/volumen y cifrar también las copias de seguridad. Nunca publicar `.env` ni incluirlo en los ZIP.
- El límite de intentos y las sesiones se guardan en MongoDB. Si se escala a varias instancias, usar el mismo MongoDB seguro y un broker WebSocket compartido; el broker actual del Print Agent vive en memoria del proceso.

## PWA e instalación

1. Desplegar cada frontend en HTTPS con su manifest, iconos y `sw.js` en la raíz del dominio.
2. Abrir la web con Chrome/Edge actualizado. El botón **Instalar/Descargar** usa el aviso nativo cuando el navegador lo ofrece; en otros casos muestra cómo instalarla desde el menú del navegador.
3. En iPhone/iPad, abrir el sitio en Safari y usar **Compartir → Agregar a pantalla de inicio**. iOS no siempre presenta un botón de instalación generado por la web.
4. Abrir la app instalada para confirmar el modo independiente. La instalación también requiere manifest válido, HTTPS, iconos y que el service worker termine de registrarse.

La aplicación no puede obligar a un navegador a mostrar un botón nativo de descarga. Si el botón dice “Descargar” y no abre un cuadro, seguir los pasos del menú; el navegador puede no emitir `beforeinstallprompt` hasta que se cumplan sus criterios.

## Notificaciones

- Las notificaciones usan Web Push estándar, service workers y claves VAPID propias. No se integra una app de OTP ni un servicio de notificaciones de pago. El proveedor push del navegador/OS realiza la entrega y puede aplicar sus propias políticas.
- Configurar `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` y `VAPID_SUBJECT` en el Backend; la clave privada nunca se copia a los frontends. Reinstalar las claves exige que los dispositivos se suscriban de nuevo.
- Gestión solicita permiso solo en navegadores seguros que soportan Push API. En teléfonos/tablets se muestra la activación únicamente dentro de la PWA instalada; en escritorio puede activarse desde el navegador.
- Store aplica la misma regla: en móvil debe instalarse primero y luego activar desde la PWA. En escritorio puede activarse desde el navegador.
- Al activar, el navegador pregunta permiso. Si antes se rechazó, hay que habilitar notificaciones en permisos del sitio y recargar. Un perfil del navegador, modo incógnito o sistema operativo puede bloquearlas.
- Gestión recibe avisos de nuevas comandas cuando el Backend crea la comanda y los envía a las suscripciones activas. Store recibe avisos definidos por el módulo de notificaciones. Si la app está visible, el service worker evita duplicar el aviso del sistema.
- Probar desde un dominio HTTPS real (localhost solo sirve para desarrollo), con VAPID configurado y el navegador autorizado. La entrega depende de la conexión del dispositivo y de las políticas del navegador.

## Variables por proyecto

Revisar los `.env.example` incluidos. Backend necesita MongoDB, claves por instalación, URLs permitidas y credenciales solo para las integraciones que se usen. Gestión y Store reciben únicamente la URL pública del Backend; nunca incluir secretos VAPID, Mercado Pago o MongoDB en variables `VITE_*`.
