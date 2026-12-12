# Portfolio

Next.js (App Router) + TypeScript, next-intl (inglés en `/`, español en `/es`) y contenido MDX en `docs/content`.

## Desarrollo local

```bash
npm ci
cp .env.example .env
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Antes de subir cambios: `npm run lint` y `npm run build`.

## Variables de entorno

Las variables `NEXT_PUBLIC_*` se incrustan en el bundle durante el build: van como **build args**. El resto son secretos o configuración de servidor y solo existen en **runtime**; nunca se pasan al build.

| Variable | Momento | Obligatoria | Por defecto | Uso |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | build | Sí | — | Origen público (sin `/` final) para `metadataBase`, sitemap, OG y JSON-LD. En producción debe ser `https://`. |
| `RESEND_API_KEY` | runtime | Sí (contacto) | — | API key de Resend para el formulario de contacto. |
| `CONTACT_FROM_EMAIL` | runtime | Sí (contacto) | — | Remitente verificado en Resend, p. ej. `Portfolio <onboarding@resend.dev>`. |
| `CONTACT_TO_EMAIL` | runtime | Sí (contacto) | — | Destinatario de los mensajes de contacto. |
| `OPENAI_API_KEY` | runtime | Sí (chat) | — | API key de OpenAI para el chat RAG. |
| `OPENAI_CHAT_MODEL` | runtime | No | `gpt-4o-mini` | Modelo de chat. |
| `OPENAI_EMBEDDING_MODEL` | runtime | No | `text-embedding-3-small` | Modelo de embeddings. |
| `PINECONE_API_KEY` | runtime | Sí (chat) | — | API key de Pinecone. |
| `PINECONE_INDEX` | runtime | Sí (chat) | — | Nombre del índice de Pinecone. |
| `CHAT_MAX_INPUT_CHARS` | runtime | No | `500` | Longitud máxima del mensaje del chat. |
| `CHAT_RATE_LIMIT_PER_HOUR` | runtime | No | `10` | Límite de mensajes del chat RAG por hora e IP (protege la API key). |
| `CHAT_DAILY_BUDGET_USD` | runtime | No | `1` | Tope diario estimado de coste del chat en USD (protección adicional). |

Los valores de ejemplo están en [`.env.example`](.env.example).

### Índice de conocimiento (RAG)

`npm run index:knowledge` (alias: `npm run ingest`) borra todos los vectores del índice Pinecone y vuelve a embeber el corpus desde la misma fuente de verdad del sitio:

- CV estructurado: `docs/content/cv/{en,es}.ts` (+ `shared.ts`) vía el documento `profile`
- Casos: `docs/content/work/<locale>/*.mdx`
- Notas publicadas (`published: true`): `docs/content/notes/<locale>/*.mdx`

Se ejecuta en local con `.env` (`OPENAI_*`, `PINECONE_*`); no forma parte de la imagen Docker. Los PDF en `public/cv/` son solo descarga; no se indexan.

## Contenido

| Qué | Dónde |
| --- | --- |
| Datos del perfil que no se traducen (nombre, email, enlaces, ubicación, arXiv, stats, stack, fechas de formación, rutas del CV) | [`docs/content/profile.ts`](docs/content/profile.ts) |
| Textos traducibles de la interfaz y del perfil | `messages/en.json`, `messages/es.json` |
| Casos de estudio (página del caso y tarjeta de la home, bloque `home` del frontmatter) | `docs/content/work/<locale>/<slug>.mdx` |
| Notas (solo se muestran / indexan las que tienen `published: true`) | `docs/content/notes/<locale>/<slug>.mdx` |
| CV estructurado (fuente de verdad del chat RAG) | `docs/content/cv/{en,es}.ts` |
| CV descargable (PDF) | `public/cv/` |

Tras cambiar el CV, los casos, las notas o el perfil, vuelve a ejecutar `npm run index:knowledge` para reindexar el chat.

## Docker

La app se construye con `output: "standalone"` y se sirve con `node server.js` como usuario no root en el puerto 3000.

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com -t portfolio .
docker run -p 3000:3000 --env-file .env portfolio
```

Health check: `GET /api/health` responde `200` con `{"status":"ok"}`. La imagen incluye `wget` y define un `HEALTHCHECK`.

## Despliegue en Coolify

1. Crea un recurso desde el repositorio con build pack **Dockerfile**.
2. Puerto expuesto: `3000`.
3. Health check: ruta `/api/health`, puerto `3000`.
4. Variables:
   - `NEXT_PUBLIC_SITE_URL`: marca **Build Variable** y usa el dominio público `https://`.
   - Secretos y configuración de servidor (`OPENAI_API_KEY`, `PINECONE_API_KEY`, `PINECONE_INDEX`, `RESEND_API_KEY`, `CONTACT_*`, `OPENAI_*_MODEL`, `CHAT_*`): solo runtime, **sin** marcar Build Variable.
5. Cambiar cualquier `NEXT_PUBLIC_*` requiere un nuevo build; los secretos de runtime solo requieren reiniciar.
