# PALIFY

PALIFY es una aplicación local para crear contenido de video con ayuda de IA. Esta versión se ejecuta en el navegador y utiliza Node.js para iniciar el servidor local.

## Requisitos

- Windows, macOS o Linux.
- [Node.js](https://nodejs.org/) instalado (se recomienda una versión LTS compatible con el proyecto).
- Una clave de API de Anthropic para las funciones que utilizan Claude.

## Descargar PALIFY

1. Abre el repositorio: https://github.com/Abel67xd/Palify
2. Selecciona **Code → Download ZIP**.
3. Extrae el ZIP en una carpeta de tu equipo.

También puedes clonar el repositorio con Git:

```bash
git clone https://github.com/Abel67xd/Palify.git
```

## Instalar y ejecutar

Abre una terminal dentro de la carpeta del proyecto y entra en la carpeta `palify`:

```bash
cd Palify/palify
```

Si descargaste el ZIP y ya estás dentro de la carpeta extraída, entra directamente en `palify` si esa es la carpeta que contiene `server.js` y `package.json`.

Instala las dependencias:

```bash
npm install
```

Inicia PALIFY:

```bash
node server.js
```

Cuando aparezca el mensaje `Palify en http://localhost:3000`, abre esta dirección en tu navegador:

http://localhost:3000

Para cerrar PALIFY, vuelve a la terminal y presiona `Ctrl + C`.

## API de Anthropic

Las funciones de IA necesitan una clave de API de Anthropic. Configúrala desde la sección correspondiente de PALIFY si la aplicación te la solicita.

- No compartas tu clave API.
- No la publiques en GitHub ni la incluyas en capturas de pantalla.
- El uso de la API puede generar cargos según las condiciones de tu cuenta de Anthropic.

## Solución de problemas

### `node` o `npm` no se reconoce

Node.js no está instalado o la terminal no ha actualizado su PATH. Instala Node.js y vuelve a abrir la terminal.

### `Cannot find module`

Asegúrate de estar en la carpeta que contiene `package.json` y ejecuta:

```bash
npm install
```

### El navegador no puede conectarse

Comprueba que la terminal siga mostrando que PALIFY está ejecutándose. Después abre:

http://localhost:3000

### El puerto 3000 está ocupado

Cierra la aplicación que esté usando ese puerto o inicia PALIFY con otro puerto:

**Windows CMD:**
```cmd
set PORT=3001 && node server.js
```

**PowerShell:**
```powershell
$env:PORT=3001; node server.js
```

Después abre http://localhost:3001.

## Privacidad y funcionamiento

PALIFY inicia el servidor enlazado a `127.0.0.1`, por lo que está pensado para ejecutarse en el propio equipo. No configures el servidor para exponerlo públicamente sin revisar antes su seguridad.

---

**PALIFY — Run locally with Node.js.**
