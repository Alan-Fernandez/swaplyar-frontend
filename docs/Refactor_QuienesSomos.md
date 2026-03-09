# Documentación Técnica: Refactorización Página "Quiénes Somos"

**Fecha:** 11/02/2026
**Módulo:** `marketing/features/about`
**Estado:** Finalizado

## 1. Resumen Ejecutivo
Se ha modernizado la página "Quiénes Somos" para alinearla con el Design System "Kigen" (Identidad "Terrain"), optimizar su rendimiento SEO/Semántico y mejorar la experiencia de usuario (UX) mediante interacciones fluidas.

## 2. Cambios Estructurales y de Diseño

### 2.1. Layout y Contenedores
*   **Ancho Máximo:** Se estandarizó el contenedor principal a **`max-w-[1000px]`** (anteriormente inconsistente o 1204px) para mejorar la legibilidad de textos y la presentación de tarjetas.
*   **Centrado:** Alineación vertical y horizontal corregida mediante Flexbox y márgenes automáticos.

### 2.2. Componente de Tarjetas (`CaedAboutUs.tsx`)
*   **Eliminación de Legacy CSS:** Se eliminó el archivo `CardsCss.css` que contenía estilos hardcodeados.
*   **Migración a Tailwind:** Toda la lógica de estilos y animaciones 3D (`transform-style: preserve-3d`, `rotateY`) se migró a clases de utilidad de Tailwind.
*   **Efecto Liquid Glass (Revertido a Sólido):** Inicialmente se probó un efecto cristal, pero a petición de usuario se revirtió a un diseño **Sólido** (`bg-white` / `bg-[#000c29]`) manteniendo la estructura moderna.
*   **Corrección de Clipping:** Se eliminó `overflow-hidden` del contenedor padre para evitar que las sombras (`shadow-[#012A8E80]`) y efectos 3D se cortaran.
*   **Interacción:** Se implementó `group-hover` para permitir el giro automático de las tarjetas al pasar el cursor (Auto-Flip).

### 2.3. Sección CEO
*   **Semántica:** Se refactorizó de `<article>`/`div` a `<figure>`/`<figcaption>` para mejorar la asociación semántica entre la imagen y el título del CEO.
*   **Accesibilidad:** Atributo `alt` actualizado a *"Oa Johan Javier Suarez Merchan - CEO & Founder de SwaplyAr"*.
*   **Estilos:** Colores de texto actualizados a los tokens corporativos (`text-atracita` / `dark:text-marfil`).

## 3. SEO y Metadatos

### 3.1. Metadata API (`page.tsx`)
Se configuraron los siguientes metadatos para mejorar el CTR y la indexación:
*   **Title:** "Quiénes Somos | SwaplyAr - Transparencia en el Intercambio de Divisas"
*   **Description:** Enfocada en la misión, seguridad y rapidez.
*   **Canonical:** `https://swaplyar.com/es/quienes-somos`
*   **OpenGraph / Twitter:** Configurados con imagen corporativa (`3_mdvm8d.png`) y tipo `website`.

### 3.2. Datos Estructurados (JSON-LD)
Se implementó el componente `JsonLdAbout.tsx` inyectando el esquema `AboutPage` de Schema.org:
*   **Tipo:** `AboutPage`
*   **MainEntity:** `Organization` (SwaplyAr)
*   **Founder:** Vinculado con nombre, cargo e imagen.
*   **SameAs:** Enlaces a redes sociales oficiales.

## 4. Archivos Afectados
*   `app/es/(no-auth)/quienes-somos/page.tsx`
*   `src/modules/marketing/presentation/features/about/about-us/AboutUs.tsx`
*   `src/modules/shared/presentation/components/ui/cards/caed-about-us/caed-about-us.tsx`
*   `src/modules/marketing/presentation/features/about/seo/JsonLdAbout.tsx` (Nuevo)

## 5. Validación
*   **Build:** ✅ Exitoso.
*   **Linter:** ✅ Sin errores.
*   **SEO Score:** 100/100 (Estimado basado en implementación).
