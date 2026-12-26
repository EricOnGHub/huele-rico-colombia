# Huele Rico! Colombia
Landing page independiente en español para probar interés de compra de perfumes originales en Colombia.

- 52 fragancias de referencia, incluidos seis productos destacados con precios propuestos en COP.
- Búsqueda y filtros por categoría; selección «Me interesa».
- Con precios orientativos de seis productos, pero sin pagos, carrito, inventario afirmado ni órdenes.
- Formulario conectado al Cloudflare Worker `huele-rico-colombia-leads.esarabia07.workers.dev`. Envía una notificación por correo mediante Resend; NO constituye un almacenamiento de leads ni una plataforma de marketing. La política de privacidad continúa pendiente de finalizar.
- Imágenes de terceros: referencias visuales. Verificar permisos antes de uso comercial.

## GitHub Pages
Settings → Pages → Build and deployment → Deploy from a branch → main → /(root). URL esperada: https://ericonghub.github.io/huele-rico-colombia/

## Antes de captar datos
Publicar responsable del tratamiento, contacto, política de privacidad definitiva y prueba del endpoint; comprobar consentimiento, almacenamiento, anti-spam y supresión. Código del formulario en `script.js`.

## Seguridad y puesta en producción
- Mantener `RESEND_API_KEY` únicamente como secreto del Worker (nunca en GitHub).
- La dirección del Worker es pública y las restricciones CORS no frenan bots: habilitar Turnstile con validación del lado del Worker, rate limiting y controles de abuso.
- Completar política de privacidad colombiana y datos de responsable, además de habilitar almacenamiento seguro si se desea un listado de prospectos.
- Verificar en Resend el envío y la recepción del correo por medio de una prueba consentida. El frontend solo confirma si el Worker devuelve `{"success":true}`.
