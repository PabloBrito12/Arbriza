# Arbriza Agency — sitio web (v0.1)

React + Vite + TypeScript + Tailwind v4 + Motion. Formulario con función serverless de Vercel y Resend (sin base de datos).

## Ejecutar en local
```bash
npm install
npm run dev          # http://localhost:5173 (el formulario no envía aquí)
npm run build        # verifica TypeScript y genera /dist
```
Para probar también `/api/contact` en local: `npx vercel dev` (requiere cuenta de Vercel) con un archivo `.env` basado en `.env.example`.

## Dónde editar el contenido
Todo en `src/data/content.ts`: correo, redes, servicios, proyectos, proceso, equipo y FAQ. Los TODO marcan placeholders.
Imágenes finales en `public/images/` (WebP/AVIF). Colores y tipografías en `src/index.css`.

## Formulario y correo
Variables (solo en Vercel > Settings > Environment Variables, nunca en el código): `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL`.
1. Crea cuenta en resend.com y una API key.
2. Verifica tu dominio en Resend (registros DNS SPF/DKIM; puede tardar horas). Sin dominio verificado solo envía a tu propio correo.
3. `FROM_EMAIL` debe usar ese dominio, por ejemplo `Arbriza <hola@tudominio.com>` (ejemplo, no real).
La API valida los datos, ignora bots con honeypot y limita 3 envíos/10 min por IP en memoria. Para algo más robusto, agrega un captcha (p. ej. Turnstile) o un almacén externo para el límite.

## Despliegue
1. Sube el proyecto a GitHub. 2. Importa el repo en Vercel (detecta Vite). 3. Agrega las variables de entorno. 4. Conecta el dominio.
Nota: el plan Hobby de Vercel es solo no comercial; para el sitio de la agencia se requiere un plan de pago.

## Pendiente (siguientes fases)
Preloader, Lenis/GSAP (scroll suave y secciones fijas), sección "Por qué Arbriza", página de privacidad, filtros de proyectos, SEO completo (canonical, sitemap, og:image, datos estructurados), logotipo con texto, fotos reales y revisión de rendimiento/accesibilidad.
El isotipo actual es provisional (trazado desde PNG): reemplázalo por el SVG definitivo en `src/assets/isotipo.svg` y `public/favicon.svg`.
