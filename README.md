# Portafolio · Didier Cahun

Landing de una sola página en HTML/CSS/JS estático. Sin frameworks, sin build y sin CDN.

```
index.html        marcado, SEO y enlaces de contacto
css/styles.css    tokens (oscuro/claro, acento #C6F432), layout y animaciones
js/content.js     TODO el contenido editable (ES/EN, fechas, stack)
js/app.js         idioma, tema, listas, teléfono ligado al scroll, copiar correo
js/fx.js          nombre letra por letra, tilt, botones magnéticos
assets/           didier.jpg, og.jpg, favicon.svg, fonts/ (WOFF2 autoalojadas)
reference/        export original de Claude Design (solo referencia, no se despliega)
```

## Probar en local

```bash
python3 -m http.server 8000   # o: npx serve
# abre http://localhost:8000
```

## Editar textos y fechas

Todo está en `js/content.js`:

- **Fechas de experiencia:** `experience[]`, un objeto por commit, en el mismo orden que `es.exp` / `en.exp`.
  Edita `start` y `end` (texto libre, p. ej. `'03/2023'`). `end: null` muestra «Actual» / «Present».
- **Textos:** bloques `es` y `en`. Mantén las mismas claves en ambos idiomas.
- **Experiencia, seguridad e IA:** listas `exp`, `sec`, `ai` dentro de cada idioma.
- **Stack (build.gradle / pubspec.yaml):** `code.gradle` y `code.pub`. `%0`…`%6` se reemplazan por los comentarios de `gComment`.
- **Certificaciones:** `certs`.

Los enlaces de contacto (correo, WhatsApp, teléfono, LinkedIn, GitHub) están en `index.html`, sección `#contacto`.
El botón «Copiar correo» toma el correo del enlace `mailto:` principal.
El mensaje que aparece escrito al abrir el correo o WhatsApp está en `msg` de `content.js` (uno por idioma).

El tema y el idioma se guardan en `localStorage` (claves `theme` y `lang`).

## Antes de publicar

En `index.html` reemplaza `https://portafolio-one-pied-11.vercel.app` por tu dominio real en `canonical`,
`og:url`, `og:image` y `twitter:image` (Open Graph exige URL absolutas).

## Desplegar en Vercel

1. Sube el repositorio a GitHub.
2. En [vercel.com/new](https://vercel.com/new) importa el repositorio.
3. Framework Preset: **Other**. Build Command y Output Directory: vacíos (se sirve la raíz).
4. Deploy. `.vercelignore` excluye `reference/` (7.6 MB) del despliegue y `vercel.json` añade cabeceras de caché.

Por CLI: `npx vercel --prod`.

## Notas de calidad

- Contraste AA en ambos temas, foco visible, skip link y `aria-label` en controles.
- `prefers-reduced-motion` desactiva animaciones, tilt y botones magnéticos.
- Peso aproximado de la página: ~290 KB (fuentes ~100 KB, foto ~122 KB, HTML+CSS+JS ~80 KB). Ningún JS supera 30 KB.
