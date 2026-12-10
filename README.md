# Arbriza Agency — sitio web

Sitio de Arbriza Agency construido con React, Vite, TypeScript, Tailwind CSS y Motion.

## Ejecutar en local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # verifica TypeScript y genera /dist
```

Para probar `/api/contact` y `/api/chat` en local: `npx vercel dev` con un archivo `.env.local` basado en `.env.example`.

## Páginas

- `/`: inicio, nosotros, servicios y proyectos destacados.
- `/proyectos`: portafolio y proceso de trabajo.
- `/contacto`: formulario y preguntas frecuentes.

## Contenido y recursos

El contenido editable está en `src/data/content.ts`. Las imágenes de proyectos están en `public/images/`; los videos y pósteres de marca, en `public/videos/`; los logos, favicons e imagen Open Graph, en `public/icons/`.

## Formulario y correo

Variables de entorno para Vercel: `RESEND_API_KEY`, `CONTACT_EMAIL`, `FROM_EMAIL`. No las guardes en el código.

La API valida los datos, usa un campo honeypot y limita tres envíos por cada diez minutos por IP en memoria.

## Cookies y chat IA

El aviso guarda una única cookie propia para recordar que se reconoció el aviso; no se usan cookies de analítica ni publicidad. El chat envía los mensajes a la API del servidor y desde allí a OpenAI para generar respuestas. No incluyas información sensible en el chat.

Configura `OPENAI_API_KEY` como variable de entorno de servidor en Vercel para habilitarlo. `OPENAI_MODEL` es opcional y por defecto usa `gpt-4.1-mini`. La credencial nunca debe llevar el prefijo `VITE_` ni incluirse en el frontend. Los límites de uso del chat están en memoria por instancia; para tráfico sostenido conviene sustituirlos por un limitador compartido.

Vercel sirve cabeceras de seguridad definidas en `vercel.json`.

## Despliegue

El proyecto está preparado para Vercel. Configura las variables de correo antes de habilitar el envío del formulario.
