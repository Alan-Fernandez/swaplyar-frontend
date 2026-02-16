# Informe de Diagnóstico: Footer SwaplyAr

**Fecha:** 10/02/2026
**Componente:** `src/components/layouts/footer/Footer.tsx`
**Estado:** Funcional (Legacy)

## 1. Estado Actual (Resumen Técnico)
El Footer actual implementa una arquitectura híbrida que renderiza componentes distintos según la ruta (`FooterPrincipal` vs `FooterBlog`). Estructuralmente, utiliza un contenedor `<footer>` con clases legacy (`rs-wrapper-v4`) y un layout responsivo que cambia drásticamente entre móvil (Acordeones) y escritorio (Columnas de enlaces).
A nivel de diseño, **no está sincronizado** con el nuevo sistema Kigen: utiliza valores hexadecimales hardcodeados (`#012D8A`, `#FFFFFF`) y tipografías antiguas (`font-textFont`). No implementa el efecto glassmorphism del Header, siendo un bloque sólido o transparente dependiendo del contexto.
La lógica de navegación maneja correctamente `next/link` y `next/image` para el logo optimizado, pero la internacionalización está "dura" con prefijos `/es/` en el archivo de datos `footerLinks.ts`.

## 2. Lista de Deuda Técnica
*   **Estilos Hardcoded:** Uso de colores arbitrarios (`#012D8A`) en lugar de variables semánticas (`text-azul-m-500`).
*   **Clases Legacy:** Presencia de clases CSS globales obsoletas como `.rs-wrapper-v4` y `.one-info-footer`.
*   **Iconografía Inconsistente:** Dependencia de `FontAwesome` (pesada) en lugar de migrara a `Lucide React` (usado en otras partes modernas).
*   **Layout Limitado:** El contenedor `navbar-desktop:max-w-screen-desktop` limita el ancho, impidiendo un diseño "Full-Width" real como el del Header.
*   **i18n Rígido:** Las rutas en `footerLinks.ts` incluyen `/es/` manualmente, complicando la expansión a otros idiomas.

## 3. Recomendación de Mejora (Roadmap)
Basado en el éxito del refactor del Header, se recomienda:

1.  **Arquitectura Full-Width:** Eliminar contenedores limitantes y aplicar la estructura `w-full` (fondo) + `max-w-[1204px]` (contenido) para alinear con el Header.
2.  **Kigen Design System:**
    *   Migrar fondos a `bg-marfil-50` / `bg-atracita-700`.
    *   Aplicar tipografía `Open Sans` (`font-primary`).
    *   Evaluar aplicación de `backdrop-blur` si el footer flota sobre contenido, o colores sólidos institucionales si es cierre de página.
3.  **Refactor de Iconos:** Reemplazar FontAwesome por `Lucide React` para reducir el bundle size.
4.  **Limpieza de Código:** Eliminar componentes de Acordeón si el diseño nuevo permite listas colapsables CSS o un diseño más limpio, y purgar clases globales.
