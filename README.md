# THE CLAIRE EXPERIENCE

*An entire universe, dedicated to one person.*

Web de cumpleaños hecha con Next.js 15, TypeScript, Tailwind CSS 4, Framer Motion y Lucide.

**Idioma:** mezcla editorial de inglés y francés. Los títulos de sección van en inglés y los subtítulos, etiquetas, botones y detalles en francés. Puedes escribir cada texto en el idioma que prefieras.

---

## 1. Verla en tu ordenador

Necesitas Node.js 20 o una versión más nueva.

```bash
npm install
npm run dev          # → http://localhost:3000
```

---

## 2. Dónde se edita todo

**Solo tienes que tocar UN archivo de texto: `src/data/claire.ts`.** Ningún componente lleva contenido personal escrito dentro.

- El texto **[entre corchetes]** es un placeholder. En la web se ve en cursiva gris con un subrayado punteado, así sabes de un vistazo qué falta.
- Al reemplazarlo, borra también los corchetes: `"[Trait 1]"` → `"Curious"`.
- Los enlaces vacíos (`url: ""`) muestran el estado elegante «Link coming soon».
- Puedes borrar o añadir tarjetas, mensajes, canciones o párrafos y el diseño se adapta solo.

| Sección | Bloque en `claire.ts` |
|---|---|
| 01 Entrance (fecha y edición del encabezado) | `site` |
| 02 Who is Claire, really? (intro, ficha, cita, redes) | `claire` |
| 03 The Claire Effect (tarjetas que se giran y cinta de palabras) | `claireEffect` |
| 04 The Archive (pies de foto y fechas) | `archive.captions` |
| 05 The People (mensajes de amigos y familia) | `people` |
| 06 The Soundtrack (playlist y canciones) | `soundtrack` |
| 07 To be continued… | `nextChapter` |
| 08 Final message (la carta) | `letter` |

**Spotify:** pega un enlace normal en `soundtrack.playlistUrl`, por ejemplo `https://open.spotify.com/playlist/XXXX`. La web lo convierte sola en reproductor.

**Redes sociales:** la web de Claire (claireamiouni.my.canva.site) ya está enlazada. Faltan Instagram, TikTok y LinkedIn. Solo se enlazan las URLs que tú escribas. La web no lee ni copia nada de las cuentas.

---

## 3. Fotos y vídeos: dónde va cada archivo

```
public/media/
├── portrait/
│   ├── claire-portrait.jpg       ← foto principal de la sección 02
│   └── claire-portrait-alt.jpg   ← foto que aparece al tocar el retrato y en la portada móvil
├── archive/                      ← THE ARCHIVE: todo lo que metas aquí aparece solo
│   ├── 01-img-4987.jpg
│   ├── …
│   └── 19-img-5261.jpg
├── people/                       ← fotos de amigos (opcional)
│   └── nombre.jpg
└── og/og-image.jpg               ← imagen de vista previa al compartir el enlace (1200×630)
```

### The Archive
- Arrastra fotos (`.jpg .png .webp .avif`) o vídeos (`.mp4 .webm`) a `public/media/archive/`. No hace falta tocar código.
- **El orden lo marca el nombre del archivo.** Empieza los nombres con `01-`, `02-`… para controlarlo.
- **Pie de foto y fecha:** en `archive.captions` usa el nombre exacto del archivo como clave:
  ```ts
  "03-img-5015.jpg": { caption: "First swim of the summer", date: "Aug 2025" },
  ```
- **Portada de un vídeo (opcional):** pon una imagen con el mismo nombre más `.poster.jpg`. Por ejemplo, `20-dance.mp4` lleva `20-dance.poster.jpg`.
- **Antes de subir fotos:** redúcelas a unos 2000 px como máximo y quítales los metadatos. Las 19 fotos que me pasaste ya están reducidas a 1800 px, y les he borrado los datos EXIF, incluida la ubicación GPS.
- Cada vez que añadas archivos, vuelve a desplegar la web (ver punto 5).

### Fotos de amigos
Guarda la foto en `public/media/people/` y escribe la ruta en su entrada de `people`, por ejemplo `photo: "/media/people/lucia.jpg"`. Si no hay foto (`photo: ""`), aparece un círculo con sus iniciales.

---

## 4. Detalles escondidos
- Escribir **c-l-a-i-r-e** en un teclado cambia la web a modo noche. Volver a escribirlo la devuelve a su estado normal.
- **Tocar 5 veces el logo TCE** del menú hace lo mismo en el móvil.
- Al **tocar el retrato** de la sección 02 aparece otra foto.
- Las tarjetas de la sección 03 se giran y el disco de la sección 06 se para y arranca al tocarlo.
- En la sección 07, Claire puede tachar la lista «Things to experience». Lo que marque queda guardado en su navegador.
- **«One last thing ✦»** abre la sorpresa final: las palabras que usan sus amigos para describirla giran alrededor de su nombre. Mientras `people.threeWords` siga con placeholders, se usan palabras genéricas en inglés y francés («Iconic», «Solaire»…). En cuanto escribas las palabras reales, sustituyen a las genéricas.

---

## 5. Publicación actual: GitHub Pages

La web publicada está en la carpeta `docs/`, y GitHub Pages la sirve desde `main /docs`.

**Para actualizarla después de editar `claire.ts` o las fotos:**
```bash
npm install
python3 scripts/build-artifact.py        # genera artifact-build/ con rutas relativas
rm -rf docs && cp -r artifact-build docs && touch docs/.nojekyll
git add -A && git commit -m "Update" && git push
```

## 6. Otras opciones para publicar

La web ya viene preparada para un uso privado:
- etiqueta `noindex` y `robots.txt` con `Disallow`, para que Google no la indexe;
- `referrer: no-referrer`, para que los enlaces externos no revelen la dirección de la web;
- ningún dato se recoge de redes sociales.

**Ojo: `noindex` no es una contraseña.** Cualquiera que tenga el enlace puede abrir la web y ver las fotos.

### Opciones (precios comprobados en diciembre de 2026; confírmalos antes de pagar)

| Opción | Cómo se entra | Coste aproximado |
|---|---|---|
| **A. Vercel con enlace secreto** | Enlace difícil de adivinar, sin contraseña | Gratis (plan Hobby) |
| **B. Vercel con Password Protection** | Una contraseña compartida | Plan Pro de pago más un cargo extra por proyecto |
| **C. Cloudflare Pages con Cloudflare Access** | Claire escribe su email y recibe un código | Access es gratis hasta 50 usuarios. Seguramente necesitarás un dominio propio |
| **D. Netlify con Password Protection** | Una contraseña compartida | Requiere el plan Pro de Netlify |

**Mi recomendación:** la **A**, si te parece suficiente un enlace secreto. Si quieres una contraseña de verdad sin pagar cada mes, la **C**.

### Desplegar en Vercel (A o B)
1. Sube esta carpeta a un repositorio **privado** de GitHub.
2. En vercel.com, elige **Add New → Project**, importa el repositorio y pulsa **Deploy**. Vercel detecta Next.js automáticamente.
3. Para que el enlace sea difícil de adivinar, cambia el nombre del proyecto a algo como `claire-x7k2p9`.
4. (Opcional, opción B) Ve a **Settings → Deployment Protection → Password Protection**.

### Desplegar en Cloudflare Pages (C)
1. Genera la versión estática:
   ```bash
   STATIC_EXPORT=1 npm run build
   ```
   El resultado queda en la carpeta `out/`.
2. En el panel de Cloudflare, ve a **Workers & Pages → Create → Pages** y conecta el repositorio o sube la carpeta `out/`.
   - Build command: `STATIC_EXPORT=1 npm run build`
   - Output directory: `out`
3. En **Zero Trust → Access → Applications**, crea una aplicación de tipo self-hosted para el dominio. Pon como política «Emails: el email de Claire (y el tuyo)» y como método de entrada «One-time PIN».

---

## 7. Estructura técnica

```
src/
├── app/            layout.tsx (metadatos, fuentes), page.tsx, globals.css (paleta y tipografía)
├── components/
│   ├── Experience.tsx   orquestador y modo secreto
│   ├── Nav.tsx          barra con capítulo actual, progreso e índice a pantalla completa
│   ├── ui.tsx           <T> (placeholders), Reveal, MaskLines, SectionMeta
│   └── sections/        una sección por archivo (Entrance … FinalMessage)
├── data/claire.ts  ← TODO el contenido
└── lib/            archive.ts (lee public/media/archive al compilar), content.ts
```

- **Tipografías:** Archivo (variable, con eje de anchura), Fraunces (serif blanda) y JetBrains Mono. Las tres son libres y se sirven desde la propia web, sin llamadas a Google.
- **Paleta:** papel `#EFEAE0`, tinta `#151311`, rojo `#E8452C`, cobalto `#2747FF`, mantequilla `#F4E04D`, salvia `#AAB296` y rosa `#E2B6AA`.
- **Accesibilidad:** HTML semántico, textos alternativos, foco visible, navegación con teclado (Esc y flechas en el visor) y respeto de la opción de sistema `prefers-reduced-motion`.
