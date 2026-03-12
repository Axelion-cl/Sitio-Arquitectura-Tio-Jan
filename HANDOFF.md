# Handoff — Sitio HAAS / Arquitectos

## Estado actual
El proyecto está **completo y funcional**, compilando sin errores. Solo falta conectar EmailJS con credenciales reales para que el formulario envíe correos.

## Stack
- React 18 + Vite + TypeScript
- TailwindCSS + clsx + tailwind-merge
- @emailjs/browser (instalado, pendiente configurar)

## Archivos clave
- `src/App.tsx` — componente principal, formulario de contacto, lógica EmailJS
- `src/components/ui/grid-pattern.tsx` — componente de fondo animado (de 21st.dev)
- `src/lib/utils.ts` — función `cn()` (clsx + tailwind-merge)
- `src/index.css` — estilos globales, animaciones, fuentes, clases utilitarias
- `index.html` — título, meta description, Google Fonts (Inter + Playfair Display)

## Tarea pendiente: configurar EmailJS

Las credenciales están en `src/App.tsx` líneas 7–9 como placeholders:

```ts
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'
```

### Pasos para completar

1. Crear cuenta en https://emailjs.com
2. **Email Services** → Add New Service → conectar Gmail o el correo del cliente → obtener `SERVICE_ID`
3. **Email Templates** → Create New Template → usar estas variables en el cuerpo:
   - `{{from_name}}` — nombre del visitante
   - `{{from_email}}` — email del visitante
   - `{{phone}}` — teléfono (opcional)
   - `{{message}}` — mensaje
   - Guardar → obtener `TEMPLATE_ID`
4. **Account** → General → copiar **Public Key**
5. Reemplazar los 3 valores en `src/App.tsx:7-9`
6. `npm run build` → subir carpeta `dist/` a Hostinger

## Deploy en Hostinger
- Tipo de sitio: **Custom PHP/HTML** (no Node.js)
- Solo subir el contenido de `dist/` al File Manager
- No se necesita servidor corriendo

## Comandos útiles
```bash
npm run dev      # desarrollo local
npm run build    # genera dist/ para producción
npm run preview  # previsualizar el build
```
