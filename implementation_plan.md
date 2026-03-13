# Sitio Web "En Construcción" — Arquitectura Tío Jan

Crear un sitio web estático tipo "en construcción" para un arquitecto, usando React + Vite con el componente GridPattern de 21st.dev como fondo. El sitio se desplegará en Hostinger.

## User Review Required

> [!IMPORTANT]
> **Hostinger: ¿PHP/HTML o Node.js?** → Recomiendo **"Custom PHP/HTML website"** porque:
> - El sitio final es **HTML/CSS/JS estático** (solo se usa React para construirlo, no para servirlo)
> - `npm run build` genera una carpeta `dist/` con archivos estáticos que se suben directamente
> - No necesitas un servidor Node.js corriendo — es más simple, rápido y económico
> - Solo subes los archivos de la carpeta `dist/` al File Manager de Hostinger

> [!NOTE]
> **Información que necesito para personalizar el sitio:**
> 1. ¿Cómo se llama tu tío o su estudio de arquitectura? (para el título/logo)
> 2. ¿Tiene algún correo de contacto o teléfono que quiera mostrar?
> 3. ¿Tiene algún logo o preferencia de colores?
> 4. ¿Quieres algún texto específico además de "Sitio en construcción"?

## Proposed Changes

### Proyecto Vite + React

Inicializaré un proyecto Vite con React + TypeScript en el workspace existente.

#### [NEW] `package.json`, `vite.config.ts`, `tsconfig.json` (auto-generados por Vite)

Configuración estándar de Vite + React + TypeScript.

---

### Componente GridPattern

#### [NEW] `src/components/ui/grid-pattern.tsx`

El componente GridPattern proporcionado por el usuario, adaptado al proyecto.

---

### Utilidades

#### [NEW] `src/lib/utils.ts`

Función `cn()` para combinar clases CSS (usa `clsx` + `tailwind-merge`).

---

### Página Principal

#### [NEW] `src/App.tsx`

Landing page "en construcción" con diseño premium:
- Fondo oscuro elegante con GridPattern animado
- Nombre del estudio de arquitectura (título principal)
- Mensaje "Sitio en construcción" con icono
- Información de contacto (si se proporciona)
- Animaciones sutiles de entrada
- Diseño responsive

#### [NEW] `src/index.css`

Estilos globales con tipografía premium (Google Fonts), paleta de colores oscura/dorada, y animaciones.

---

### Configuración Tailwind

#### [NEW] `tailwind.config.js`, `postcss.config.js`

Configuración de TailwindCSS (necesario para el `cn()` y las clases del GridPattern).

## Verification Plan

### Manual Verification
1. Ejecutar `npm run dev` y verificar en el navegador que:
   - El GridPattern se renderiza correctamente como fondo
   - El diseño es visualmente atractivo y responsive
   - Las animaciones funcionan
2. Ejecutar `npm run build` y verificar que la carpeta `dist/` se genera correctamente con todos los archivos estáticos

### Deployment Steps (para el usuario)
1. Ejecutar `npm run build` en el proyecto
2. Subir el contenido de la carpeta `dist/` al File Manager de Hostinger
3. Verificar que el sitio carga correctamente en el dominio
