# Palify

Crea videos verticales 9:16 con tu propio Claude.

## Usar
1. Instala Node.js 18 o superior.
2. En esta carpeta: `npm start`
3. Abre http://localhost:3000
4. Gratis: copia las instrucciones, pégalas en claude.ai y regresa la respuesta a Palify.
5. Opcional, de pago: inicia con la variable de entorno ANTHROPIC_API_KEY para ver «Generar video automático». Cada video consume saldo de tu clave.

Sin clave puedes pulsar **Ver ejemplo**.

## Versión 0.1
- Tema o enlace, Sonnet u Opus, voz en español, 6 estilos, subtítulos, descarga.
- La voz usa la del navegador: se oye en la vista previa, pero **el archivo descargado no lleva audio**.
- La clave se guarda solo en la pestaña y pasa por tu servidor local hacia Anthropic.

## Versión 0.4
- Diseño nuevo: galería de estilos con fotos, buscador y filtros por categoría.
