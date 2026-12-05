# English con lucho

Proyecto de seguimiento para que Lucho repase y aprenda inglés.

Ejercicios para aprender inglés, pensados para practicar en el móvil. Todo funciona en el navegador, sin servidor ni cuentas, y las frases se pueden escuchar en inglés británico.

## Qué incluye

| Sección | Qué se practica |
| --- | --- |
| **Verbos › Frases** | Presente, pasado, presente continuo y pregunta con respuesta corta, para 94 verbos. |
| **Verbos › Tabla** | Una planilla por verbo: I, you, he / she / it, we, you, they contra presente, continuo, pasado, participio y futuro. Se corrige solo lo que está rellenado. |
| **Gramática** | Do / does / would / can, futuro (going to y will), modales (should, can, could, would), cantidades (some, any, many, much, a lot of) y palabras de pregunta. |
| **Leer y escribir** | Párrafos para conjugar, preposiciones con escenas en 3D y el clima. |
| **Hoy** | La fecha de hoy en inglés y el progreso. |
| **Hoja para imprimir** | Genera una hoja de ejercicios con su hoja de respuestas, que se puede descargar en PDF (también desde el móvil) o imprimir. |

Cada frase tiene un botón de altavoz con audio grabado (voz británica femenina, `bf_emma` de Kokoro) en dos velocidades: **lenta** (por defecto) y **normal**.

## Ejecutarlo en local

Es un sitio estático, basta con servir la carpeta:

```bash
npm start            # o: python3 -m http.server 8000
```

Después abre <http://localhost:8000>. No se puede abrir `index.html` con doble clic porque el navegador bloquea la carga del audio desde `file://`.

## Pruebas

```bash
npm install
npx playwright install chromium
npm test
```

La prueba revisa que cada frase tenga audio en las dos velocidades, que la tabla corrija solo lo rellenado, que el quiz de modales funcione, que la hoja imprimible se genere y se descargue en PDF, y que no haya errores de JavaScript ni desbordamiento horizontal en un móvil.

## Publicarlo en GitHub Pages

1. Sube el repositorio a GitHub (rama `main`).
2. En **Settings › Pages › Build and deployment**, elige **Source: GitHub Actions**.
3. El flujo `.github/workflows/pages.yml` publica el sitio en cada cambio de `main`.

## Estructura

```
index.html            Estructura de la página
css/styles.css        Estilos (tema retro de videojuego)
js/app.js             Toda la lógica: datos, ejercicios, navegación y reproductor de audio
audio/                Audio en velocidad normal (sprites .mp3 + index.json)
audio/slow/           Audio en velocidad lenta
tools/audio/          Scripts para regenerar el audio
js/vendor/            html2canvas y jsPDF (licencia MIT), para descargar la hoja en PDF; se cargan solo al pulsar el botón
tests/smoke.js        Prueba de humo con Playwright
```

## Cómo funciona el audio

- Cada frase se normaliza (minúsculas, sin signos) y se busca en `index.json`, que indica en qué archivo y en qué segundo está.
- Las frases se agrupan en archivos pequeños ("sprites" de 25 frases, unos 300 KB) para que el móvil descargue poco cada vez. La página descarga en segundo plano el audio de las frases que se ven en pantalla y solo guarda en memoria los 3 últimos bloques.
- Si una frase no tiene audio (por ejemplo la fecha de hoy), o si el audio no carga, se usa la voz del navegador y aparece un aviso.
- En iPhone, el interruptor lateral de silencio apaga el audio de las páginas web. La página intenta evitarlo, pero si no suena, es lo primero que hay que mirar.

## Añadir contenido y regenerar el audio

Los datos están al principio de `js/app.js`: verbos (`V`), párrafos (`PARA`), modales (`MODAL`), cantidades (`QTY`), y así. Si añades o cambias frases hace falta generar su audio:

```bash
# 1. Lista las frases nuevas (añade al final de tools/audio/clips.json)
npm run audio:sentences

# 2. Descarga el modelo de voz (una vez) y prepara el entorno
pip install kokoro-onnx soundfile numpy
tools/audio/prepare_assets.sh

# 3. Genera el audio de lo que falte (es reanudable; se puede repartir en 4 procesos)
cd tools/audio
for s in 0 1 2 3; do python3 generate.py --shard $s --shards 4 & done; wait

# 4. Velocidad lenta y empaquetado
./slow.sh build/wav build/wav_slow
python3 package.py build/wav ../../audio
python3 package.py build/wav_slow ../../audio/slow
```

Generar las 3.296 frases desde cero tarda de 2 a 3 horas en una CPU de 4 núcleos. `ffmpeg` debe estar instalado.

## Créditos y licencias

- Voz: [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (licencia Apache-2.0), usada a través de los paquetes de npm `kokoro-q8-shards` y `kokoro-local-runtime` y del paquete de Python `kokoro-onnx`.
- Escenas en 3D: [three.js](https://threejs.org) (MIT), cargado desde cdnjs.
- Tipografías: Press Start 2P, Silkscreen, Jersey 15 e IBM Plex Mono, de Google Fonts (licencia OFL).

Aún no se ha elegido una licencia para el código. Añade un archivo `LICENSE` antes de hacer público el repositorio si quieres que otras personas puedan reutilizarlo.
