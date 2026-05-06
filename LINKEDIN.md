# LinkedIn Strategy · JobPilot

---

## POST PRINCIPAL (copiar y pegar en LinkedIn)

---

Construí la herramienta que necesitaba para encontrar trabajo.

Llevo semanas mandando CVs y perdía el hilo: ¿A quién apliqué? ¿En qué fase estoy? ¿Escribí carta de presentación?

Así que construí **JobPilot** en un fin de semana — un SaaS completo con IA para gestionar candidaturas.

Lo que hace:

→ **Kanban board** para visualizar todas las candidaturas (Wishlist → Aplicado → Entrevista → Oferta)
→ **AI Match Score**: pega la oferta de trabajo y Claude puntúa tu encaje 0-100, destacando fortalezas y gaps
→ **Generador de carta de presentación**: personalizada para cada empresa en segundos
→ **Dashboard analítico**: tasa de respuesta, conversión a entrevista, tiempo medio

**Stack técnico:**
• Next.js 15 + TypeScript (App Router)
• Supabase (PostgreSQL + Auth + Row Level Security)
• Anthropic Claude API para el análisis y generación de texto
• Recharts para las visualizaciones
• GitHub Actions CI/CD
• Desplegado en Vercel

Lo más interesante técnicamente fue diseñar el prompt para que Claude devuelva siempre JSON estructurado con score, strengths, gaps y keywords — y luego visualizarlo en la UI con un score ring animado en SVG.

El proyecto está 100% open source en GitHub (enlace en los comentarios).

¿Alguien más ha construido herramientas para facilitar su propia búsqueda de empleo? 👇

#OpenToWork #SoftwareEngineering #NextJS #AI #TypeScript #FullStack #Supabase #ClaudeAI #BuildInPublic

---

## FOTOS QUE NECESITAS HACER (en orden de impacto)

### 📸 FOTO 1 — La landing page (la más importante)
**Qué hacer:** Abre el proyecto en local (`npm run dev`) → ve a localhost:3000 → haz pantalla completa en Chrome/Edge → screenshot
**Por qué funciona:** Primera imagen = lo que más se ve. El diseño oscuro con degradado morado llama la atención en el feed.
**Tamaño:** 1280x720 o más grande. El feed de LinkedIn muestra imagen completa para el primer slide.

### 📸 FOTO 2 — El Kanban board con datos reales
**Qué hacer:** Ve al /dashboard → rellena 5-6 candidaturas reales tuyas (o invéntate empresas aspiracionales: Google, Stripe, Vercel...) → screenshot del board completo
**Por qué funciona:** Muestra el producto funcionando. Las empresas ven que sabes construir UIs funcionales.
**Tip:** Pon al menos una tarjeta en "Offer" con un emoji 🎉 — genera curiosidad y positividad.

### 📸 FOTO 3 — El AI Analysis Modal abierto
**Qué hacer:** Haz click en una candidatura → se abre el modal de análisis → si tienes ANTHROPIC_API_KEY, haz el análisis real → screenshot con el score ring visible (ej. 87%) y los chips de strengths/gaps
**Por qué funciona:** Esto es lo que diferencia tu proyecto. Una UI de IA bien diseñada = impacto visual inmediato.
**Tip:** Busca una oferta de trabajo real en LinkedIn que cuadre bien con tu perfil para tener un score alto.

### 📸 FOTO 4 — El dashboard de Analytics
**Qué hacer:** Ve a la pestaña Analytics → screenshot con los gráficos de barras y el pie chart visibles
**Por qué funciona:** Recharts bien estilizado muestra que dominas visualización de datos, muy valorado.

### 📸 FOTO 5 — El código (GitHub)
**Qué hacer:** Sube el proyecto a GitHub → ve a lib/claude.ts o app/api/analyze/route.ts → screenshot del código en GitHub con tema oscuro
**Por qué funciona:** Los recruiters técnicos y developers hacen click para ver el repo. Código limpio y tipado = puntos.
**Tip:** Activa el tema oscuro de GitHub (Settings → Appearance → Dark).

### 📸 FOTO 6 — El README en GitHub (opcional pero muy útil)
**Qué hacer:** Screenshot del README renderizado en GitHub con la tabla de contenidos visible
**Por qué funciona:** Un README bien documentado muestra madurez profesional. Pocas personas del bootcamp/universidad lo hacen.

---

## ESTRUCTURA DEL POST EN LINKEDIN (carousel de 6 slides)

Si quieres hacer un **carousel PDF** (aumenta 3x el alcance vs imagen normal):

| Slide | Contenido |
|-------|-----------|
| 1 | Título grande: "Construí la herramienta que necesitaba para buscar trabajo" + logo JobPilot |
| 2 | Screenshot landing page + "¿Por qué lo construí?" (2-3 bullets) |
| 3 | Screenshot Kanban + "Kanban board con drag & drop" |
| 4 | Screenshot AI Analysis + "Claude AI puntúa tu encaje 0-100" |
| 5 | Stack técnico visual (iconos de Next.js, Supabase, Claude, etc.) |
| 6 | CTA: "100% Open Source — link en comentarios" + tu foto/nombre |

Herramienta para hacer el carousel: **Canva** (gratis) → busca "LinkedIn Carousel" → tema oscuro.

---

## COMENTARIO ANCLADO (añadirlo inmediatamente tras publicar)

```
🔗 GitHub: https://github.com/TU_USUARIO/jobpilot
🚀 Demo: https://jobpilot.vercel.app

Stack completo documentado en el README.
```

---

## TIMING

- **Publicar:** Martes, miércoles o jueves entre 8:00-10:00 AM o 17:00-19:00 (hora España)
- **Responde a los primeros comentarios** en los primeros 30 minutos — el algoritmo de LinkedIn premia la interacción temprana
- **Etiqueta a 2-3 personas** que conozcas que trabajen en tech para que comenten

---

## SEGUNDO POST (una semana después)

Título: "Lo que aprendí construyendo mi primer SaaS completo en un fin de semana"

Estructura:
1. El problema más difícil que resolví (el prompt engineering para JSON estructurado)
2. Lo que haría diferente (testing, más error handling)
3. Métrica que te sorprendió (velocidad de Claude, coste real de la API)

Este segundo post cierra el loop y muestra que piensas como ingeniero, no solo como dev.
