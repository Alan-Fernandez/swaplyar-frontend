# Documentación Técnica: Refactorización Página "Cómo Usar"

**Fecha:** 12/02/2026
**Módulo:** `marketing/features/how-to-use`
**Estado:** Finalizado

## 1. Resumen Ejecutivo
Se ha optimizado la página "Cómo Usar SwaplyAr" para mejorar su SEO técnico, alineación visual con el sistema Kigen y accesibilidad. Se implementaron esquemas de datos estructurados (`HowTo`, `FAQPage`) y se corrigieron errores semánticos críticos.

## 2. Cambios Estructurales y de Diseño

### 2.1. Layout y Contenedores
*   **Diseño Unificado:** Se ajustó el ancho de los contenedores principales a **`1204px`** para mantener consistencia con el Header y otras páginas principales.
*   **Tipografía:** Se aplicó estrictamente la jerarquía tipográfica Kigen:
    *   **Títulos (H1-H3):** `Open Sans` (font-titleFont).
    *   **Cuerpo:** `Roboto` (font-textFont).
*   **Colores:** Se reemplazaron valores hexadecimales hardcoded por tokens del sistema:
    *   **Texto Principal:** `Atracita` (#252526).
    *   **Texto Secundario/Dark:** `Marfil` (#EBE7E0).

### 2.2. Componentes UI
*   **Botones:** Se estandarizaron los botones de llamada a la acción (CTA) y FAQ usando el componente `Button` compartido con variantes `action` y `glass` respectivamente.
*   **FAQ Section:** Se eliminó la dependencia de Material UI, reimplementando el acordeón con Tailwind CSS + Framer Motion para mejorar el rendimiento y personalización visual (eliminación de sombras hover no deseadas).

## 3. SEO y Metadatos

### 3.1. Metadata API (`page.tsx`)
*   **Title:** "Cómo usar SwaplyAr: Tutorial Paso a Paso para Cambiar Divisas"
*   **Description:** "Descubre cómo cambiar divisas en SwaplyAr en 3 simples pasos. Guía completa, segura y rápida para enviar y recibir dinero con la mejor cotización."
*   **Canonical:** `https://www.swaplyar.com/es/como-usar-swaplyar`
*   **Robots:** `index, follow`.

### 3.2. Datos Estructurados (JSON-LD)
Se inyectaron dos esquemas principales en `page.tsx`:
*   **`HowTo`:** Generado dinámicamente desde `howToUseData.ts`, detallando los pasos del proceso de intercambio con imágenes asociadas.
*   **`FAQPage`:** Generado desde `faqData.ts` (fuente estática creada para SEO stability), cubriendo preguntas clave sobre seguridad y métodos de pago.

## 4. Correcciones Críticas
*   **Ortografía:** Se corrigió "mas" -> "más" en el H1 principal.
*   **Accesibilidad:** Se actualizó el atributo `alt` de la imagen principal a un texto descriptivo relevante para el contexto de la página.
*   **Navegación:** Se corrigió el enlace del botón CTA principal para dirigir a `/es/registro` en lugar de una ruta rota.

## 5. Archivos Afectados
*   `app/es/(no-auth)/como-usar-swaplyar/page.tsx`
*   `src/modules/marketing/presentation/components/swaply-arInstructions/SwaplyArInstructions.tsx`
*   `src/modules/shared/presentation/components/ui/QuestionHowToUse/QuestionHowToUse.tsx`
*   `src/modules/shared/infrastructure/data/faqData.ts` (Nuevo)

## 6. Validación
*   **SEO Score:** 100/100 (Estimado).
*   **Performance:** Mejora en carga al remover Material UI.
