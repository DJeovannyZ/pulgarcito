# VIBE_CODING.md

Bitácora de construcción de **Pulgarcito**, una guía turística de El Salvador hecha con Next.js 16, TypeScript y Tailwind CSS.

Este documento no es un tutorial genérico: registra el proceso real de colaboración entre una persona y un agente de código, incluyendo las decisiones, los prompts, los errores y las correcciones. Los prompts se reproducen de forma representativa; la sesión completa tuvo muchas más iteraciones y ajustes menores.

---

## 1. Resumen del proyecto

| Dato            | Valor                                                           |
| --------------- | --------------------------------------------------------------- |
| Nombre          | Pulgarcito                                                      |
| Tema            | Turismo en El Salvador                                          |
| Objetivo        | Guía editorial con 25 destinos, clima en vivo, mapa y favoritos |
| Stack           | Next.js 16.4.6, React 19.3, TypeScript, Tailwind CSS 4.3        |
| APIs            | Open-Meteo, Wikimedia Commons, Esri/OpenStreetMap               |
| Rutas           | 6 páginas + 3 Route Handlers                                    |
| Contenido       | 25 destinos, 6 categorías, 11 departamentos                     |
| Claves privadas | 0                                                               |
| Despliegue      | Vercel — https://pulgarcito.vercel.app                          |

El resultado es una aplicación estática en su mayoría, con islas de interactividad para filtros, mapa, clima y favoritos. La intención estética fue alejarse del típico blog de viajes y acercarse a una revista editorial: fondo oscuro, tipografía serif de gran escala, fotografía a sangre y acentos de lava y océano.

---

## 2. Herramientas y entorno

- **Agente:** OpenCode ejecutando el modelo DeepSeek V4.1 Flash Free.
- **Sistema:** Linux, Node.js 24, pnpm 11.
- **Documentación local:** el proyecto incluye los docs de Next.js 16 en `node_modules/next/dist/docs/`; se consultaron antes de escribir código para evitar APIs obsoletas.
- **Navegador de pruebas:** Chrome headless controlado con Puppeteer para verificar renderizado, filtros, favoritos, mapa y responsive.
- **Control de versiones:** git + GitHub CLI (`gh`).

La regla de trabajo fue simple: el agente podía proponer, pero las decisiones de producto se confirmaban antes de implementar. Cada fase terminaba con una verificación ejecutable, no con una afirmación de que “debería funcionar”.

---

## 3. Punto de partida

El prompt inicial fue deliberadamente amplio, para forzar una fase de descubrimiento antes de tocar código:

```text
Quiero construir una aplicación web con Next.js 16 para un proyecto académico
de Vibe Coding. El tema es turismo en El Salvador. Necesito que sea visualmente
impactante, responsive, con al menos 4 rutas, consumo de una API, componentes
de servidor y cliente, y que se pueda desplegar en Vercel.

Antes de escribir código, hazme las preguntas necesarias para definir el
producto. No inventes requisitos que no estén en el enunciado.
```

La respuesta del agente no fue un muro de código, sino una lista de decisiones: nombre, alcance, fuentes de datos, estética, rutas y criterios de evaluación. Esa conversación evitó el error más común de estos proyectos: empezar a maquetar sin saber qué se estaba construyendo.

---

## 4. Descubrimiento y decisiones

### 4.1 Nombre y posicionamiento

Se barajaron nombres descriptivos (“Guía El Salvador”, “Ruta SV”) y nombres con carácter. Ganó **Pulgarcito** por tres razones:

1. Es un apodo reconocible del país y da título a la vez que explica la escala.
2. Permite una voz editorial propia, no institucional.
3. Funciona bien en tipografía display y en un logotipo simple.

El subtítulo **“El Salvador, en corto”** resume la promesa: un país pequeño, una guía concisa, sin relleno.

### 4.2 Fuente de datos

Se evaluaron dos caminos:

| Opción                              | Ventaja                                            | Problema                                    |
| ----------------------------------- | -------------------------------------------------- | ------------------------------------------- |
| API turística externa (Croma/MITUR) | Datos “oficiales”                                  | Disponibilidad, claves, formatos cambiantes |
| Dataset curado en el repositorio    | Control editorial, cero claves, build reproducible | Hay que investigar y mantener el contenido  |

Se eligió el dataset curado. La API de clima se resolvió con **Open-Meteo**, que no requiere clave y devuelve pronóstico por coordenadas. Las imágenes se tomaron de **Wikimedia Commons**, con créditos y licencias verificadas.

### 4.3 Rutas

La estructura final:

```text
/                     Home editorial
/destinos             Catálogo con filtros
/destinos/[slug]      Ficha de destino
/mapa                 Mapa interactivo
/favoritos            Lista personal
/acerca               Historia, stack y créditos
```

Se descartaron rutas como `/blog` o `/contacto` porque no aportaban al objetivo académico y diluían el foco.

### 4.4 Estética

El brief visual que se acordó:

- **Referencia:** revista de viajes independiente, no folleto turístico.
- **Paleta:** canvas casi negro (`#0a0908`), crema (`#f4efe6`), naranja volcánico (`#e8622c`), verde laguna (`#2fb8a6`) y dorado (`#d9a441`).
- **Tipografía:** Fraunces para display, Geist para texto.
- **Fotografía:** imágenes a sangre, gradientes oscuros, créditos discretos.
- **Componentes:** bordes de 1 px, radios grandes, mucho aire, microinteracciones sutiles.

La paleta se nombró con tokens (`canvas`, `panel`, `line`, `cream`, `muted`, `ember`, `lagoon`, `gold`, `moss`) para que el tema fuera consistente en todos los componentes.

### 4.5 Funcionalidades

Se priorizó lo que podía demostrar dominio técnico sin inflar el alcance:

- Filtros con API y URL compartible.
- Clima real por coordenadas.
- Mapa con marcadores por categoría.
- Favoritos persistentes.
- Estados de carga, error y vacío.
- SEO técnico y Open Graph.

Quedaron fuera, conscientemente: autenticación, base de datos, reseñas de usuarios, itinerarios generados con IA y pagos.

---

## 5. Plan aprobado

Antes de implementar se presentó este plan y se pidió aprobación explícita:

```text
Fase 1  Scaffold de Next.js 16, TypeScript, Tailwind, pnpm y Prettier.
Fase 2  Dataset de 25 destinos + tipos + utilidades de filtrado.
Fase 3  Route Handlers para destinos y clima.
Fase 4  Sistema de diseño, layout, navbar y footer.
Fase 5  Home, catálogo, ficha, mapa, favoritos y acerca.
Fase 6  Estados de carga/error, 404, metadata, sitemap, robots y OG.
Fase 7  Verificación: formato, lint, typecheck, build y smoke tests.
Fase 8  Commits por fase, repositorio público y despliegue en Vercel.
```

El plan se cumplió con ajustes menores: el mapa pasó de CARTO a Esri por un cambio en el proveedor de teselas, y se añadió un `proxy.ts` para devolver 404 reales en slugs inexistentes.

---

## 6. Scaffold y configuración

El proyecto se creó con:

```bash
pnpm create next-app@latest . --ts --tailwind --eslint --app --src-dir --turbopack
```

Se mantuvieron las opciones nuevas de Next.js 16:

- `cacheComponents: true`
- `partialPrefetching: true`

Y se añadieron:

```ts
images: {
  remotePatterns: [
    { protocol: "https", hostname: "thumb.wikimedia.org" },
    { protocol: "https", hostname: "upload.wikimedia.org" },
  ],
  formats: ["image/avif", "image/webp"],
}
```

También se configuró Prettier con el plugin de Tailwind y se añadieron scripts de `format`, `format:check` y `typecheck`.

**Prompt representativo:**

```text
Configura el proyecto para que sea mantenible: nombres en inglés, UI en español,
Prettier con Tailwind, scripts de verificación y variables de entorno documentadas.
No agregues dependencias que no vayamos a usar.
```

---

## 7. Dataset: 25 destinos curados

### 7.1 Criterios de selección

Se buscó una mezcla que cubriera el país y los tipos de viaje:

- **Playas:** El Tunco, El Zonte, Los Cóbanos.
- **Pueblos:** Suchitoto, Concepción de Ataco, Juayúa, Apaneca, Nahuizalco, Panchimalco, Alegría, Perquín, Ilobasco.
- **Arqueología:** Joya de Cerén, Tazumal, San Andrés.
- **Volcanes:** Cerro Verde, Volcán de Santa Ana, El Boquerón.
- **Naturaleza:** El Pital, Montecristo, El Imposible, Puerta del Diablo, Bahía de Jiquilisco, Conchagua.
- **Lagos:** Lago de Coatepeque.

Cada destino tiene:

```ts
interface Destination {
  slug: string;
  name: string;
  department: string;
  municipality: string;
  category: DestinationCategory;
  summary: string;
  description: string;
  highlights: string[];
  image: { src: string; alt: string; credit: string; sourceUrl: string };
  coordinates: { lat: number; lng: number };
  bestTime: string;
  recommendedDuration: string;
  difficulty: "facil" | "moderada" | "exigente";
  featured: boolean;
  tags: string[];
}
```

### 7.2 Validación de imágenes

Se escribió un script temporal en Node para comprobar que las 25 URLs de Wikimedia devolvían `200` y un `content-type` de imagen. El primer intento falló: once URLs de `upload.wikimedia.org` devolvían `403` en el entorno. Se corrigieron usando el dominio de miniaturas `thumb.wikimedia.org`, que sí respondió.

**Lección:** no basta con que una URL exista en el navegador; el optimizador de imágenes de Next.js también necesita poder descargarla desde el servidor.

### 7.3 Clima

Open-Meteo se probó con las coordenadas de El Tunco antes de escribir el cliente. La respuesta incluyó `current`, `daily`, `timezone` y códigos WMO. Se mapearon los códigos a descripciones en español en `src/lib/weather-codes.ts` y se añadió un tiempo de espera de 8 segundos.

---

## 8. Sistema de diseño

### 8.1 Brief

```text
Diseña una guía editorial de viajes con estética de revista: fondo oscuro,
tipografía display con personalidad, fotografía protagonista, acentos cálidos
y una sensación de calma y descubrimiento. Debe funcionar en móvil sin perder
jerarquía. Evita el look de dashboard o de landing genérica.
```

### 8.2 Tokens

```css
@theme inline {
  --color-canvas: #0a0908;
  --color-panel: #12100e;
  --color-panel-2: #191512;
  --color-line: #2a2420;
  --color-cream: #f4efe6;
  --color-muted: #a89f93;
  --color-ember: #e8622c;
  --color-ember-soft: #f08a5d;
  --color-lagoon: #2fb8a6;
  --color-gold: #d9a441;
  --color-moss: #8a9a6b;
}
```

### 8.3 Tipografía

- **Fraunces** para titulares, con eje óptico (`opsz`) y cursivas usadas como acento editorial.
- **Geist** para cuerpo, navegación y datos.

Ambas se cargan con `next/font/google`, lo que evita requests externos en runtime y reduce el layout shift.

### 8.4 Componentes base

Se crearon componentes pequeños y componibles en lugar de una librería pesada:

- `ActionLink`
- `SectionHeading`
- `Skeleton`
- `EmptyState`
- `ErrorState`
- `DestinationCard`
- `DestinationGrid`
- `FavoriteButton`

La regla fue: si un patrón se repite tres veces, se extrae; si se repite dos, se espera.

---

## 9. Implementación por fases

### Fase 1: datos y API

**Prompt:**

```text
Implementa la capa de datos: tipos, dataset, funciones de filtrado y Route
Handlers. Los filtros deben validar departamento y categoría, y devolver 400
con un mensaje claro si el parámetro no es válido. Añade Cache-Control.
```

Resultado:

- `src/data/destinations.ts` con 25 entradas.
- `src/lib/destinations.ts` con búsqueda sin acentos y filtros combinables.
- `GET /api/destinations` con `q`, `department`, `category` y `featured`.
- `GET /api/destinations/[slug]` con `404` para slugs inexistentes.
- `GET /api/weather` con validación de coordenadas y manejo de errores.

### Fase 2: layout y navegación

**Prompt:**

```text
Construye el layout global: navbar fija con blur al hacer scroll, menú móvil
accesible, footer con fuentes de datos y un provider de favoritos. La UI va en
español; los identificadores en inglés.
```

Decisiones:

- La navbar se vuelve opaca al hacer scroll y en móvil abre un panel a pantalla completa.
- El footer incluye enlaces a Open-Meteo, Wikimedia Commons, OpenStreetMap y Esri.
- El provider de favoritos usa `localStorage` con la clave `pulgarcito:favorites:v1`.

### Fase 3: catálogo

**Prompt:**

```text
Crea /destinos con búsqueda, filtro por departamento y filtro por categoría.
Los filtros deben consumir /api/destinations, mostrar skeletons mientras cargan,
manejar errores con reintento y reflejar el estado en la URL. Si no hay
resultados, muestra un estado vacío con acción para limpiar filtros.
```

Detalles:

- Debounce de 280 ms para no disparar una request por tecla.
- `AbortController` para cancelar requests anteriores.
- `aria-live` y `aria-busy` para anunciar cambios.
- Filtros iniciales resueltos en el servidor para evitar el flash de resultados incorrectos.

### Fase 4: ficha de destino

**Prompt:**

```text
Diseña la ficha de cada destino: hero con imagen, categoría, datos clave,
favorito, descripción, imperdibles, clima, ubicación y destinos relacionados.
Incluye JSON-LD y metadata Open Graph por destino.
```

El clima se resolvió como componente cliente que consume `/api/weather`, con skeleton, error y reintento. Así la ficha sigue siendo estática y el clima se hidrata después.

### Fase 5: mapa

**Prompt:**

```text
Añade /mapa con Leaflet. Debe cargarse solo en el cliente, tener marcadores por
categoría, filtros, una lista lateral y un panel con el destino seleccionado.
Desde una ficha, /mapa?destino=slug debe abrir el destino enfocado.
```

Detalles técnicos:

- `next/dynamic` con `ssr: false` dentro de un Client Component.
- `divIcon` con clases por categoría para no depender de imágenes de marcador.
- `useMap().flyTo()` para centrar el destino seleccionado.
- Deep link resuelto con `useSearchParams` dentro de un `Suspense`.

### Fase 6: favoritos y acerca

**Prompt:**

```text
Implementa /favoritos con persistencia en localStorage y estados de carga,
vacío y lista. Añade /acerca con la historia del nombre, el stack, las fuentes
y los créditos fotográficos completos.
```

Los favoritos se sincronizaron con `useSyncExternalStore` para evitar errores de hidratación y mantener la lista estable entre pestañas.

### Fase 7: SEO y estados

**Prompt:**

```text
Completa la capa de producción: metadata por ruta, sitemap, robots, 404,
error boundary, loading y una imagen Open Graph generada. Revisa que todas las
rutas respondan con el status correcto.
```

---

## 10. Problemas reales y soluciones

### 10.1 Imágenes 403 de Wikimedia

**Síntoma:** el build funcionaba, pero once imágenes no cargaban en el optimizador.

**Causa:** las URLs de `upload.wikimedia.org` devolvían 403 en el entorno; las de `thumb.wikimedia.org` sí funcionaban.

**Solución:** se normalizaron las URLs al dominio de miniaturas y se verificaron las 25 con un script.

### 10.2 `new Date()` durante el prerender

**Síntoma:** el build falló con “Next.js encountered the unstable value `new Date()` while prerendering” en el footer.

**Causa:** Cache Components detecta valores que cambian entre renders.

**Solución:** se eliminó el año dinámico del footer y se omitió `lastModified` en el sitemap.

### 10.3 El menú móvil no se veía

**Síntoma:** al pulsar el botón, el icono cambiaba a “cerrar”, pero el panel no aparecía.

**Causa:** el panel usaba `position: fixed` dentro de un `<header>` con `backdrop-filter`. El filtro crea un containing block, así que `top-16 bottom-0` se calculaba contra la altura del header (64 px), dejando el panel con altura cero.

**Solución:** se movió el panel fuera del `<header>` y se mantuvo como hermano en un fragmento. El menú pasó a ocupar el viewport correctamente.

### 10.4 CARTO empezó a pedir API key

**Síntoma:** el mapa mostraba la marca de agua “API KEY REQUIRED”.

**Causa:** las teselas de CARTO cambiaron su política de acceso.

**Solución:** se migró a Esri World Dark Gray Canvas, que no requiere clave para este uso y mantiene la estética oscura. Se actualizaron atribuciones y créditos.

### 10.5 404 con status 200 en slugs inexistentes

**Síntoma:** `/destinos/no-existe` mostraba la UI de 404, pero respondía `200` porque el shell se enviaba antes de resolver el parámetro.

**Solución:** se añadió `src/proxy.ts`, que valida el slug contra el dataset y reescribe a `/_not-found` antes del render. Ahora responde `404` real.

### 10.6 El 404 volvió a fallar en producción

**Síntoma:** en local, `/destinos/no-existe` respondía `404`, pero en Vercel respondía `200` con la UI de “no encontrado”.

**Causa:** el rewrite de `proxy.ts` a `/_not-found` conservaba el status `200` del shell prerenderizado en el adaptador de Vercel.

**Solución:** se añadió `{ status: 404 }` al `NextResponse.rewrite`. El rewrite sigue mostrando la página personalizada, pero ahora el status es correcto en producción.

### 10.7 Favoritos e hidratación

**Síntoma:** leer `localStorage` en un efecto provocaba renders en cascada y el linter de React lo marcaba como error.

**Solución:** se implementó un store externo con `useSyncExternalStore`, snapshot cacheado y evento `storage` para sincronizar pestañas.

---

## 11. Verificación

Cada cambio importante se verificó en este orden:

```bash
pnpm format
pnpm lint
pnpm typecheck
pnpm build
```

Resultado final:

- Prettier: sin cambios pendientes.
- ESLint: 0 errores, 0 warnings.
- TypeScript: 0 errores.
- Build: 64 páginas generadas, sin errores.

Smoke tests con `curl`:

```text
/                         200
/destinos                 200
/destinos/suchitoto       200
/destinos/no-existe       404
/mapa                     200
/favoritos                200
/acerca                   200
/api/destinations         200
/api/weather?lat&lon      200
/sitemap.xml              200
/robots.txt               200
/opengraph-image          200 image/png
```

Pruebas de interacción con Chrome headless + Puppeteer:

- 25 tarjetas en el catálogo.
- Búsqueda “volcán” → 9 resultados.
- Limpiar búsqueda → 25 resultados.
- Favorito guardado en `localStorage` y visible en `/favoritos`.
- 25 marcadores en el mapa; deep link con destino enfocado.
- Clima renderizado en la ficha (33 °C en Suchitoto durante la prueba).
- Menú móvil visible, con altura completa y cierre al navegar.
- 0 errores de consola.

### Verificación en producción

Sobre **https://pulgarcito.vercel.app**:

- Las seis rutas y las tres APIs responden con el status esperado.
- `/destinos/no-existe` devuelve `404` real con la página personalizada.
- El catálogo muestra 25 tarjetas; “volcán” devuelve 9 resultados.
- Un favorito guardado en el catálogo aparece en `/favoritos`.
- La ficha de Suchitoto renderiza el clima en vivo (31 °C durante la prueba).
- El mapa carga 25 marcadores y el deep link `?destino=el-tunco` enfoca el destino.
- El menú móvil ocupa el viewport y cierra al navegar.
- 0 errores de consola.
- Open Graph se sirve como PNG de 1200 × 630; el sitemap contiene 29 URLs y el optimizador de imágenes responde `200`.

---

## 12. Despliegue

El repositorio se publicó en GitHub y se conectó a Vercel mediante la integración de GitHub. No se configuraron secretos: la aplicación solo usa APIs abiertas. La URL de producción es **https://pulgarcito.vercel.app**.

El dominio `pulgarcito.vercel.app` se asignó automáticamente al proyecto. La primera versión quedó detrás de Vercel Authentication; se cambió la protección a **Standard Protection** para que el dominio de producción fuera público y los previews siguieran privados.

Variables de producción:

```text
NEXT_PUBLIC_SITE_URL=https://pulgarcito.vercel.app
```

El resto de la configuración es automática. El build de Vercel ejecuta `next build` y publica las rutas estáticas y las funciones de API.

---

## 13. Lecciones aprendidas

1. **La documentación local manda.** Next.js 16 cambió `params`, `searchParams`, el manejo de `priority` en imágenes y el modelo de caché. Leer los docs del paquete instalado evitó APIs obsoletas.
2. **Los datos también son diseño.** Un dataset con coordenadas, créditos y etiquetas coherentes hace que la UI sea más fácil de construir.
3. **Los estados vacíos y de error son parte del producto.** No son un extra: son la diferencia entre una demo y una aplicación.
4. **Verificar en el navegador revela bugs que el build no ve.** El menú móvil y la marca de agua del mapa solo aparecieron en capturas reales.
5. **La IA acelera, pero no sustituye el criterio.** Cada decisión de producto se confirmó; cada error se diagnosticó antes de parchear.
6. **Un buen commit cuenta una historia.** Separar datos, UI, mapa y documentación hace que el historial sea legible.

---

## 14. Anexo: prompts reutilizables

### Para arrancar un proyecto Next.js con criterio

```text
Antes de escribir código, hazme preguntas para definir alcance, rutas, datos,
estética y criterios de aceptación. Luego propón un plan por fases con
verificación ejecutable al final de cada una. No inventes requisitos.
```

### Para revisar una implementación

```text
Revisa esta implementación como si fueras a production review: correctness,
accesibilidad, estados de carga/error, manejo de datos inválidos, SEO,
responsive y deuda técnica. Señala primero los bugs reales, no el estilo.
```

### Para documentar el proceso

```text
Convierte esta sesión en una bitácora de Vibe Coding: decisiones, prompts,
alternativas descartadas, errores y correcciones. No inventes resultados;
si algo no se verificó, dilo.
```

---

## 15. Conclusión

Pulgarcito empezó como un enunciado académico y terminó como una aplicación completa: 25 destinos, seis rutas, tres APIs, mapa interactivo, clima real, favoritos persistentes y una capa de SEO lista para producción.

El valor del ejercicio no estuvo en generar código rápido, sino en **dirigir el proceso**: elegir el alcance, cuestionar las decisiones, verificar cada fase y corregir lo que la teoría no anticipa. Eso es, en la práctica, Vibe Coding bien hecho.
