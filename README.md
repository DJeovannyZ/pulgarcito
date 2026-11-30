# Pulgarcito

**Guía editorial de destinos turísticos de El Salvador.** Playas de arena negra, pueblos de café, volcanes, sitios mayas y lagos de caldera, reunidos en una aplicación construida con Next.js 16, TypeScript y Tailwind CSS.

> El Salvador, en corto.

![Vista de la página de inicio de Pulgarcito](docs/screenshots/home.webp)

## Demo

- **Producción:** pendiente de conectar el repositorio en Vercel. La URL se añade aquí al completar el despliegue.
- **Repositorio:** [github.com/DJeovannyZ/pulgarcito](https://github.com/DJeovannyZ/pulgarcito)

## Qué incluye

- **25 destinos curados** de El Salvador, con descripción editorial, coordenadas, departamento, categoría, dificultad, duración recomendada y créditos de imagen.
- **6 categorías:** playas, pueblos, arqueología, volcanes, naturaleza y lagos.
- **Catálogo interactivo** con búsqueda por texto, filtro por departamento y filtro por categoría. Los filtros se reflejan en la URL.
- **Ficha individual** por destino, con hero fotográfico, imperdibles, clima en vivo y enlaces de navegación.
- **Clima en tiempo real** con Open-Meteo: temperatura, sensación térmica, humedad, viento y pronóstico de cuatro días.
- **Mapa interactivo** con Leaflet, marcadores por categoría, panel de detalle y enlace profundo desde cada ficha (`/mapa?destino=slug`).
- **Favoritos persistentes** en `localStorage`, sin cuentas ni backend de usuario.
- **Estados de carga y error** en el catálogo, el clima y las páginas de ruta.
- **SEO técnico:** metadata por página, Open Graph generado con `ImageResponse`, JSON-LD `TouristAttraction`, sitemap y robots.
- **Diseño responsive** con tema oscuro editorial, tipografía Fraunces + Geist y componentes accesibles.

| Catálogo                                                | Ficha de destino                                     |
| ------------------------------------------------------- | ---------------------------------------------------- |
| ![Catálogo de destinos](docs/screenshots/destinos.webp) | ![Ficha de Suchitoto](docs/screenshots/detalle.webp) |

| Mapa interactivo                                | Vista móvil                                           |
| ----------------------------------------------- | ----------------------------------------------------- |
| ![Mapa interactivo](docs/screenshots/mapa.webp) | ![Inicio en móvil](docs/screenshots/mobile-home.webp) |

## Stack

| Capa      | Tecnología                                               |
| --------- | -------------------------------------------------------- |
| Framework | Next.js 16.4.6 (App Router, Turbopack, Cache Components) |
| Lenguaje  | TypeScript 5                                             |
| UI        | React 19.3, Tailwind CSS 4.3                             |
| Iconos    | Lucide React                                             |
| Mapas     | Leaflet 1.9 + React Leaflet 5                            |
| Clima     | Open-Meteo (API abierta, sin clave)                      |
| Imágenes  | Wikimedia Commons vía `next/image`                       |
| Tooling   | pnpm, ESLint, Prettier, Prettier Tailwind                |

## Rutas

| Ruta               | Tipo             | Descripción                                                           |
| ------------------ | ---------------- | --------------------------------------------------------------------- |
| `/`                | Server Component | Home editorial con hero, destacados, categorías y Ruta de las Flores. |
| `/destinos`        | Server + Client  | Catálogo con búsqueda y filtros que consumen `/api/destinations`.     |
| `/destinos/[slug]` | Server Component | Ficha del destino, clima, mapa, relacionados y JSON-LD.               |
| `/mapa`            | Client Component | Mapa Leaflet cargado dinámicamente, filtros y panel de detalle.       |
| `/favoritos`       | Client Component | Lista personal persistida en el navegador.                            |
| `/acerca`          | Server Component | Historia, stack, fuentes y créditos del proyecto.                     |

## API

Todas las respuestas son JSON y usan `Cache-Control` para permitir caché en el CDN.

| Método | Endpoint                   | Descripción                                                            |
| ------ | -------------------------- | ---------------------------------------------------------------------- |
| `GET`  | `/api/destinations`        | Lista los destinos. Acepta `q`, `department`, `category` y `featured`. |
| `GET`  | `/api/destinations/[slug]` | Devuelve un destino por slug o `404`.                                  |
| `GET`  | `/api/weather?lat=&lon=`   | Clima actual y pronóstico de cuatro días vía Open-Meteo.               |

Ejemplos:

```bash
curl "https://TU-DOMINIO.vercel.app/api/destinations?category=playa"
curl "https://TU-DOMINIO.vercel.app/api/destinations/suchitoto"
curl "https://TU-DOMINIO.vercel.app/api/weather?lat=13.4936&lon=-89.3836"
```

Ejemplo de respuesta del catálogo:

```json
{
  "data": [
    {
      "slug": "el-tunco",
      "name": "El Tunco",
      "department": "La Libertad",
      "category": "playa",
      "coordinates": { "lat": 13.4936, "lng": -89.3836 },
      "featured": true
    }
  ],
  "meta": {
    "total": 3,
    "filters": { "q": "", "department": "", "category": "playa", "featured": false }
  }
}
```

## Estructura del proyecto

```text
src/
├── app/
│   ├── api/                    # Route Handlers: destinos y clima
│   ├── destinos/               # Catálogo y ficha dinámica
│   ├── mapa/                   # Mapa interactivo
│   ├── favoritos/              # Lista personal
│   ├── acerca/                 # Información del proyecto
│   ├── layout.tsx              # Fuentes, metadata, navbar, footer
│   ├── page.tsx                # Home
│   ├── loading.tsx             # Estado de carga global
│   ├── error.tsx               # Error boundary
│   ├── not-found.tsx           # 404
│   ├── opengraph-image.tsx     # OG image generada
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── destinations/           # Tarjetas, grid, explorador, favoritos
│   ├── favorites/              # Contexto y lista de favoritos
│   ├── layout/                 # Navbar y footer
│   ├── map/                    # Mapa y explorador Leaflet
│   ├── ui/                     # Componentes base
│   └── weather/                # Panel de clima
├── data/destinations.ts        # Dataset curado de 25 destinos
├── lib/                        # Filtros, clima, categorías, utilidades
├── types/                      # Tipos de destino y clima
└── proxy.ts                    # 404 para slugs inexistentes
```

## Cómo ejecutar

Requisitos: Node.js 20+ y pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000).

Comandos disponibles:

```bash
pnpm dev          # Servidor de desarrollo
pnpm build        # Build de producción
pnpm start        # Servidor de producción
pnpm lint         # ESLint
pnpm typecheck    # TypeScript sin emitir
pnpm format       # Prettier con auto-fix
pnpm format:check # Verifica formato
```

## Variables de entorno

El proyecto funciona sin claves privadas. Solo hay dos variables, ambas opcionales:

| Variable               | Requerida | Descripción                                                                                                                |
| ---------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No        | URL pública usada en metadata, sitemap y Open Graph. En Vercel se toma de `VERCEL_PROJECT_PRODUCTION_URL` si no se define. |
| `OPEN_METEO_API_BASE`  | No        | Base de Open-Meteo. Por defecto `https://api.open-meteo.com/v1`.                                                           |

Copia `.env.example` a `.env.local` y ajusta los valores si hace falta. Nunca subas `.env.local`.

## Datos y licencias

- **Destinos:** contenido editorial propio, sintetizado a partir de información pública. Los tiempos, dificultades y recomendaciones son orientativos; confirma horarios y accesos antes de viajar.
- **Fotografías:** Wikimedia Commons, bajo licencias Creative Commons o dominio público. Cada imagen muestra su crédito y enlaza a su ficha original. Los créditos completos están en `/acerca`.
- **Clima:** [Open-Meteo](https://open-meteo.com/). Datos abiertos, atribución requerida.
- **Mapa:** teselas de [Esri](https://www.esri.com/) (World Dark Gray Canvas) sobre datos de [OpenStreetMap](https://www.openstreetmap.org/). Atribución visible en el mapa.
- **Código:** MIT. Consulta [LICENSE](LICENSE).

## Despliegue en Vercel

1. Importa el repositorio en [vercel.com/new](https://vercel.com/new).
2. Vercel detecta Next.js automáticamente; no hace falta cambiar el build command (`next build`).
3. Define `NEXT_PUBLIC_SITE_URL` con el dominio final, por ejemplo `https://pulgarcito.vercel.app`.
4. Despliega. No se necesitan secretos ni base de datos.

También puedes desplegar desde la CLI:

```bash
pnpm dlx vercel
pnpm dlx vercel --prod
```

## Decisiones de diseño

- **Datos curados en lugar de una API turística:** el objetivo era controlar la calidad editorial y evitar dependencias de claves o servicios inestables.
- **Server Components por defecto:** el contenido y los metadatos se renderizan en el servidor; el cliente solo se usa donde hay interacción real (filtros, mapa, favoritos, clima).
- **Route Handlers como contrato:** el catálogo y el clima se consumen a través de `/api/*`, lo que permite probar la API de forma independiente y cachear respuestas.
- **Persistencia local:** los favoritos no requieren login ni base de datos; `localStorage` mantiene la promesa de una guía sin fricción.
- **Accesibilidad:** navegación por teclado, `aria-pressed`, `aria-live`, `aria-busy`, skip link, foco visible y textos alternativos descriptivos.

## Documentación del proceso

El desarrollo completo —decisiones, prompts, errores y correcciones— está documentado en [VIBE_CODING.md](VIBE_CODING.md).

## Autor

**DJeovannyZ** · Proyecto académico de Vibe Coding · 2026

Si te sirvió o te inspiró, deja una estrella en el repositorio.
