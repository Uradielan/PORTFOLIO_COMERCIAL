# Reglas del proyecto — Portfolio Comercial (`portfolio-comercial`)

Este archivo define las reglas editoriales, visuales y técnicas para iterar sobre el portfolio en producción: https://portfolio-comercial-three.vercel.app/

## 1. Reglas de comunicación y copy (no negociables)
- **Idioma:** Español rioplatense (voseo), tono directo, cercano y funcional.
- **Etiquetas prohibidas:** NO usar `"front-end"`, `"back-end"` ni `"full-stack"`.
- **Sin jerga técnica:** Evitar nombres de librerías, frameworks, arquitecturas o tecnicismos innecesarios. Al cliente (PyMEs, comercios, emprendedores) le importa qué problema le resolvés, no qué stack usás.
- **Foco comercial:** Hablar siempre de soluciones de negocio concretas: páginas web, tiendas online, sistemas a medida, automatizaciones y publicidad en Google.

## 2. Dirección visual (Design System)
- **Estética:** Minimalista, editorial y profesional, con mucho aire entre secciones.
- **Paleta:** Fondo claro neutro (`#f8f7f4` / `#ffffff`), texto de alto contraste (`zinc-950` / `zinc-600`) y acento principal verde oscuro **`#022c22`**.
- **Tipografía:** `Manrope` para titulares (`tracking` levemente ajustado) y `DM Sans` para cuerpo muy legible.
- **Animaciones:** Micro-interacciones suaves al scrollear (`fade + translateY`, `stagger` leve en cards y listas) con `IntersectionObserver` y CSS liviano. Siempre respetar `prefers-reduced-motion`.

## 3. Estructura comercial de la landing
1. **Hero (1 pantalla):** Titular enfocado en resultados + CTA principal directo a WhatsApp + enlace secundario para ver proyectos.
2. **Servicios (3 bloques):**
   - **Webs y tiendas online:** Tiendanube, Shopify y sitios institucionales rápidos, pensados para celular y contacto directo por WhatsApp.
   - **Sistemas a medida y automatizaciones:** Paneles de gestión, sistemas de reservas, integraciones y bots de WhatsApp.
   - **Publicidad en Google (Google Ads):** Gestión de campañas para negocios locales que buscan consultas directas.
3. **Proyectos / Casos reales (Problema → Solución → Resultado):**
   - **ACTIVARTE:** Plataforma de gestión de instructores, clases, asistencias y liquidaciones.
   - **DKo Home / Tiendanube:** Personalizaciones y mejoras en tienda online.
   - **App de gestión de partidos y pagos:** Flujo simple para organizar asistencia y cobros.
4. **Cómo trabajo (3 pasos):**
   1. Charla y presupuesto
   2. Desarrollo
   3. Lanzamiento y acompañamiento
5. **Sobre mí:** Enfoque de negocio, comunicación clara y relaciones a largo plazo.
6. **Cierre / Contacto:** Botón directo a WhatsApp + formulario corto hacia `ruriel51@gmail.com` (Formspree).

## 4. SEO y rendimiento
- `src/index.html` con `title`, `meta description`, `canonical`, `theme-color`, Open Graph (`og:*`) y Twitter Cards (`twitter:*`).
- Prerendering estático (SSG) con `@angular/ssr` para que el HTML inicial salga con contenido en Vercel.
- Imágenes optimizadas en WebP y con `alt` descriptivos.

## 5. Checklist de verificación antes de cerrar cada iteración
1. `npm run build` con 0 errores.
2. Sin overflow horizontal en móvil (`375px`) ni en escritorio (`1440px`).
3. Meta tags y Open Graph completos en `src/index.html` y en el HTML prerenderizado.
4. Revisión de copy: cero apariciones de "front-end", "back-end", "full-stack" o jerga técnica.
