// Idioma de toda la app: cada par es [español, inglés]
let UI = 'es';
try { UI = localStorage.getItem('palify-ui') || (navigator.language.startsWith('en') ? 'en' : 'es'); } catch {}
const L = (es, en) => UI === 'en' ? en : es;
const PAIRS = `Palify: videos con tu asistente de IA|Palify: videos with your AI assistant
Estilos|Styles
Abrir Claude|Open Claude
Cambiar tema claro u oscuro|Toggle light or dark theme
Crea videos virales con IA|Create viral videos with AI
para|for
Escribe un tema, elige un estilo y genera videos para TikTok, Instagram Reels, YouTube Shorts y YouTube con un asistente de IA compatible.|Type a topic, pick a style and make videos for TikTok, Instagram Reels, YouTube Shorts and YouTube with a compatible AI assistant.
Crear video|Create video
Tema|Topic
Al estilo de otros, con el tuyo|Inspired by others, your way
¿De qué trata tu video?|What is your video about?
Video de tu computadora|Video from your computer
Cómo adjuntarlo en tu asistente (ejemplo con Claude):|How to attach it in your assistant (Claude example):
Pulsa abajo «Copiar instrucciones» y pégalas en Claude.|Press “Copy instructions” below and paste them into Claude.
En Claude, pulsa|In Claude, press
y elige subir archivos.|and choose to upload files.
En la ventana que se abre, escribe este nombre en el buscador y ábrelo:|In the window that opens, search for this name and open it:
Si no lo encuentras, presiona|If you can’t find it, press
, entra a «Este equipo» y búscalo ahí (en Mac, usa Finder).|, open “This PC” and search there (on Mac, use Finder).
Si Claude no acepta el video, descarga las capturas y adjunta esa imagen.|If Claude won’t accept the video, download the frames and attach that image.
🖼 Descargar capturas del video|🖼 Download video frames
Tus correcciones: tema, tono, colores, personajes, qué cambiar...|Your changes: topic, tone, colors, characters, what to change...
Traducir guion al español|Translate to Spanish
Título (inglés)|Title (English)
Descripción (inglés)|Description (English)
Guion / narración (inglés, una escena por línea)|Script / narration (English, one scene per line)
Traducir guion|Translate script
Respuesta del asistente|Assistant reply
Pega aquí la respuesta de tu asistente|Paste your assistant’s reply here
Usar traducción|Use translation
Versión mostrada|Shown version
Ver y exportar esta versión|Preview and export this version
Ver inglés|Show English
Ver español|Show Spanish
Modo normal|Normal Mode
Modo skills|Skills Mode
Formato|Format
Duración del video (segundos, 5–1800)|Video length (seconds, 5–1800)
Copiar instrucciones|Copy instructions
Duración máxima: 30 minutos. La descarga se graba en tiempo real.|Maximum length: 30 minutes. The download records in real time.
El Modo normal usa plantillas predefinidas y un proceso de creación simplificado. Las opciones de personalización son limitadas en comparación con el Modo skills.|Normal Mode uses predefined templates and a simplified creation workflow. Customization options are limited compared with Skills Mode.
Para una mejor voz, recomendamos usar ElevenLabs. ¿Quieres añadirlo?|For a better voice experience, we recommend using ElevenLabs. Would you like to add it?
Sí|Yes
Conecta ElevenLabs al asistente de IA que genera tu video|Connect ElevenLabs to the AI assistant that generates your video
En Claude, ElevenLabs debe estar disponible mediante una integración o herramienta compatible, como un conector o un servidor MCP. Otros asistentes tienen sus propias integraciones.|In Claude, ElevenLabs must be available through a supported integration or tool, such as a connector or an MCP server. Other assistants have their own integrations.
Configura tu clave API solo en los ajustes de esa integración o en una variable de entorno. Nunca la pegues en el chat, en scripts ni en archivos compartidos. Limita sus permisos y revócala si se expone.|Configure your API key only in that integration’s settings or an environment variable. Never paste it into chat, scripts or shared files. Limit its permissions and revoke it if exposed.
Escribir una clave en Palify no conecta ElevenLabs con Claude.|Entering a key into Palify does not connect ElevenLabs to Claude.
¿Completaste la conexión con ElevenLabs?|Have you completed the ElevenLabs connection?
Sí, ya la conecté.|Yes, I’ve connected it.
No, muéstrame las instrucciones.|No, show me the instructions.
ElevenLabs suele dar una narración más natural que la voz del navegador.|ElevenLabs usually gives more natural narration than the browser voice.
Ya conectado, Claude puede llamar a la herramienta para convertir en audio la narración de cada escena.|Once connected, Claude can call the tool to turn each scene’s narration into audio.
Palify no recibe ese audio. El asistente lo añade al MP4 que te entrega.|Palify does not receive that audio. The assistant adds it to the MP4 it delivers to you.
Para sincronizarlo, el asistente debe medir cada audio y ajustar la duración de la escena. Reproduce el MP4 para comprobarlo.|To keep it in sync, the assistant should measure each audio clip and set the scene length to match. Play the MP4 to check it.
Omitir ElevenLabs|Skip ElevenLabs
Sigue los tres pasos de arriba y luego confirma.|Follow the three steps above, then confirm.
Aún sin verificar: Palify no puede ver las herramientas de tu asistente. Copia el texto de comprobación y pégalo en tu asistente.|Not verified yet: Palify can’t see your assistant’s tools. Copy the check prompt and paste it into your assistant.
Instrucciones del Modo skills|Skills Mode Instructions
Tu asistente de IA puede necesitar internet para leer la documentación de las skills, obtener dependencias permitidas, consultar documentación oficial, usar servicios externos, obtener recursos visuales y acceder a APIs e integraciones compatibles. Sin él, algunas skills fallan.|Your AI assistant may need internet access to read Skills documentation, retrieve permitted dependencies, access official documentation, use external services, retrieve visual assets and reach supported APIs and integrations. Without it, some Skills fail.
Abre el proyecto en Claude Code.|Open the project in Claude Code.
Comprueba si el acceso a la red está activado.|Check whether network access is enabled.
Revisa los permisos de red y la configuración del entorno.|Review network permissions and environment settings.
Activa el acceso saliente a internet necesario desde los ajustes compatibles. Si los controla tu organización, pídelo al administrador.|Enable required outbound internet access through supported settings. If your organization controls them, ask your administrator.
Aprueba las solicitudes de red legítimas cuando se te pidan.|Approve legitimate network requests when prompted.
Prueba el acceso a la documentación necesaria.|Test access to the required documentation.
Vuelve a Palify y reintenta el proceso de Skills.|Return to Palify and retry the Skills workflow.
Otros asistentes de IA pueden configurarse de otra forma. No saltes ni desactives las restricciones de seguridad.|Other AI assistants may have different configuration procedures. Don’t bypass or disable security restrictions.
Video rápido dentro de Palify|Quick video inside Palify
Copia las instrucciones, envíalas a tu asistente de IA y pega aquí la respuesta.|Copy the instructions, send them to your AI assistant and paste the reply here.
Copiar instrucciones (video rápido)|Copy instructions (quick video)
Pega aquí la respuesta del asistente|Paste the assistant’s reply here
Usar clave API de Anthropic (de pago)|Use an Anthropic API key (paid)
Clave API|API key
Actualizar modelos|Refresh models
Modelo|Model
Generar video automático|Generate video automatically
Ver ejemplo|See example
Traducir al español|Translate to Spanish
Actualizar traducción|Update translation
Ver original|Show original
Ver traducción|Show translation
Traducción|Translation
Pega aquí la traducción de tu asistente|Paste your assistant’s translation here
Voz|Voice
Voz del sistema|System voice
Reproducir con voz|Play with voice
Descargar (sin voz)|Download (no voice)
Grabando… no cambies de pestaña|Recording… stay on this tab
Elige un estilo para empezar|Pick a style to start
Elige un estilo de animación (|Choose an animation style (
skills)|skills)
Volver a estilos|Back to styles
Buscar en este estilo|Search this style
Buscar skill|Search skills
Ninguna skill coincide. Prueba otra palabra o elige «Todas».|No skill matches. Try another word.
Palify. Videos con un asistente de IA compatible.|Palify. Videos with a compatible AI assistant.
Créditos de imágenes|Image credits
Anime, cómic y manga|Anime, comics and manga
Caricatura y personajes 2D|Cartoons and 2D characters
Pixel, retro y videojuegos|Pixel, retro and video games
Low poly y voxel|Low poly and voxel
3D y Blender|3D and Blender
Papel, collage y stop motion|Paper, collage and stop motion
Dibujo, pizarrón e ilustración|Drawing, whiteboard and illustration
Datos, diagramas y ciencia|Data, diagrams and science
Mapas y geografía|Maps and geography
Motion graphics y texto animado|Motion graphics and animated text
Documental, noticias y narración|Documentary, news and storytelling
Música, promos y edición|Music, promos and editing
Otras|Other
Neón|Neon
Pizarrón|Whiteboard
Papel|Paper
✅ Copiado. Estas son las instrucciones; pégalas en tu asistente de IA.|✅ Copied. Paste these instructions into your AI assistant.
No se copió solo: selecciona el texto de abajo y presiona Ctrl + C.|Couldn’t copy automatically: select the text below and press Ctrl + C.
No pude leer ese video. Prueba con un MP4.|I couldn’t read that video. Try an MP4.
Capturas descargadas en tu carpeta de Descargas: capturas.jpg|Frames saved to your Downloads folder: capturas.jpg
Elige un video y escribe tus correcciones.|Choose a video and write your changes.
Escribe primero un tema.|Type a topic first.
Primero elige un estilo de animación y una skill.|First choose an animation style and a skill.
Para este apartado usa los botones de copiar instrucciones.|In this tab, use the copy instructions buttons.
El modelo está escribiendo tu video…|The model is writing your video…
No pude leer la respuesta. Cópiala completa, desde { hasta }, con escenas suficientes para la duración.|I couldn’t read the reply. Copy all of it, from { to }, with enough scenes for the length.
Escribe un número entero de 5 a 1800 segundos (máximo 30 minutos).|Enter a whole number from 5 to 1800 seconds (30 minutes maximum).
La traducción está incompleta.|The translation is incomplete.
Traducción lista. El original se conserva.|Translation ready. The original is kept.
Traduciendo…|Translating…
No pude leer la traducción. Copia la respuesta completa.|I couldn’t read the translation. Copy the whole reply.
Consultando modelos…|Checking models…
Error: escribe al menos una línea de guion.|Error: write at least one line of script.
Sin modelo de API. Envía el texto copiado a tu asistente y pega abajo su respuesta.|No API model selected. Send the copied prompt to your assistant and paste its reply below.
Error: no pude leer esa respuesta. Copia la respuesta completa.|Error: I couldn’t read that reply. Copy the whole answer.
Traducción lista. Tu texto en inglés no cambió.|Translation ready. Your English text is unchanged.
No hay conexión con Anthropic.|Can’t connect to Anthropic.
Falta tu clave API.|Your API key is missing.
No pude interpretar la respuesta de Anthropic.|I couldn’t read Anthropic’s response.
La API respondió sin modelos: tu cuenta o workspace no tiene ninguno habilitado.|The API returned no models: none are enabled for your account or workspace.
Valida tu clave y elige un modelo de la lista.|Validate your key and choose a model from the list.
Duración no válida.|Invalid length.
Escribe un tema.|Type a topic.
Este modelo cortó la respuesta por su límite de tokens. Elige otro.|This model hit its token limit. Choose another one.
El modelo no respetó el formato o el número de escenas. Intenta de nuevo u otro modelo.|The model didn’t follow the format or scene count. Retry or use another model.
No hay video para traducir.|There is no video to translate.
La traducción llegó incompleta. Intenta de nuevo.|The translation arrived incomplete. Try again.`.split('\n').map(x => x.split('|'));
const RULES = [ // textos con partes variables
  [/^1:1 Cuadrado$/, '1:1 Square', /^1:1 Square$/, '1:1 Cuadrado'], [/^4:5 Retrato$/, '4:5 Portrait', /^4:5 Portrait$/, '4:5 Retrato'],
  [/^Elegida: /, 'Selected: ', /^Selected: /, 'Elegida: '], [/^Ver más estilos/, 'See more styles', /^See more styles/, 'Ver más estilos'],
  [/ · referencia$/, ' · reference', / · reference$/, ' · referencia'], [/^(\d+) modelos\./, '$1 models.', /^(\d+) models\./, '$1 modelos.'],
  [/Capacidades: /, 'Capabilities: ', /Capabilities: /, 'Capacidades: '], [/^No hay modelos nuevos que mostrar: /, 'No new models to show: ', /^No new models to show: /, 'No hay modelos nuevos que mostrar: ']
];
let maps;
function tr(s) {
  const k = s.trim(); if (!k) return s;
  maps ||= { en: new Map(PAIRS), es: new Map(PAIRS.map(([a, b]) => [b, a])) };
  let out = maps[UI].get(k);
  if (out === undefined && k.startsWith('Error: ')) out = 'Error: ' + tr(k.slice(7));
  const part = k.match(/^(No hay modelos nuevos que mostrar: |No new models to show: )(.*)$/);
  if (out === undefined && part) out = L('No hay modelos nuevos que mostrar: ', 'No new models to show: ') + tr(part[2]);
  const count = k.match(/^(.+) \((\d+)\)$/);
  if (out === undefined && count) out = `${tr(count[1])} (${count[2]})`;
  if (out === undefined) out = RULES.reduce((v, r) => UI === 'en' ? v.replace(r[0], r[1]) : v.replace(r[2], r[3]), k);
  return s.replace(k, () => out);
}
const ATTRS = ['placeholder', 'aria-label', 'title'];
function localize(n) {
  if (n.nodeType === 3) {
    if (n.parentElement?.closest('script,textarea,#title,#desc,#word')) return;
    const v = tr(n.data); if (v !== n.data) n.data = v;
  } else if (n.nodeType === 1) {
    for (const a of ATTRS) if (n.hasAttribute(a)) { const v = tr(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); }
    n.childNodes.forEach(localize);
  }
}
new MutationObserver(list => list.forEach(m => m.type === 'childList' ? m.addedNodes.forEach(localize) : localize(m.target)))
  .observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
