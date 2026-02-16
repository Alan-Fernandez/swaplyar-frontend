# Reporte de Diagnóstico: Página de Garantía

**Fecha:** 13/02/2026
**Ruta:** `/es/garantia`
**Estado:** Auditoría Completada

---

## 1. Mapa de Archivos
La página está construida con una arquitectura modular.

| Componente | Ruta del Archivo |
|------------|------------------|
| **Page Root** | `app/es/(no-auth)/garantia/page.tsx` |
| **Componente Principal** | `src/modules/marketing/presentation/features/legal/Warranty/Warranty.tsx` |
| **Cards Interactivos** | `src/modules/shared/presentation/components/ui/cards/card-warranty/card-warranty.tsx` |
| **Data (Textos)** | `src/modules/marketing/infrastructure/data/mockWarranty.ts` |
| **Componente Secundario** | `src/modules/marketing/presentation/features/recommendations/FlyerTrabajo/FlyerTrabajo.tsx` |

---

## 2. Diagnóstico Visual y Estructural

### A. Jerarquía y Tipografía
Se detectó una mezcla de fuentes `titleFont` (Open Sans) y `textFont` (Roboto) que podría simplificarse.

| Elemento | Texto / Contenido | Clase Actual | Observación |
|----------|-------------------|--------------|-------------|
| **H1** | "Seguridad y confianza..." | `font-titleFont text-[32px] md:text-[40px]` | ✅ Correcto. |
| **H2** | "Ventajas Exclusivas..." | `font-textFont text-[30px]` | ⚠️ Usa Roboto en lugar de Open Sans (TitleFont). |
| **H3** | Títulos de Cards | `font-textFont` | ⚠️ Usa Roboto. Se detectó clase errónea `font-vold`. |
| **Párrafos** | Intro y descripción | `font-textFont text-base` | ✅ Correcto (Roboto). |

### B. Layout y Contenedores
El contenedor principal no cumple con el estándar de `1204px`.

- **Ancho Actual:** `max-w-[927px]` (en pantallas grandes `lg`).
- **Problema:** El contenido se ve angosto en monitores desktop estándar (1366px+).
- **Acción Requerida:** Actualizar clases en `Warranty.tsx` a `max-w-screen-desktop` (1204px).

### C. Inventario de Colores (Hardcoded Hex)
Se encontraron colores "quemados" (hardcoded) que deben reemplazarse por variables de Tailwind.

**Archivo:** `card-warranty.tsx`
- `bg-[#323232]` → Reemplazar por `bg-atracita` o `bg-atracita-800`.
- `shadow-[#012A8E80]` → Usar opacidad de Tailwind o `shadow-custom-blue`.
- `bg-[#000c29]` → Color oscuro no estándar. Evaluar `bg-azul-m-900`.
- `text-darkText` / `text-lightText` → Están en uso, pero verificar contraste con fondos hardcoded.

---

## 3. SEO y Metadatos
La configuración de SEO es correcta estáticamente.

- **Title:** `Garantía SwaplyAr | Protección y Seguridad en Transacciones`
- **Description:** Presente y descriptiva (140+ caracteres).
- **Canonical:** No explicito en `page.tsx`, se asume manejado por layout o config global.

---

## 4. Plan de Acción Recomendado

1.  **Refactorización de Layout:**
    -   Modificar `Warranty.tsx` para usar `max-w-screen-desktop` (1204px).
    
2.  **Limpieza de Estilos (Clean Code):**
    -   Corregir typo `font-vold` en `card-warranty.tsx`.
    -   Unificar H2 y H3 a `font-titleFont` si se busca consistencia en encabezados.
    
3.  **Sincronización de Colores:**
    -   Crear/Usar clases utilitarias para los fondos oscuros de las cards.
    -   Eliminar hexadecimales en `card-warranty.tsx`.

4.  **Consistencia de Componentes:**
    -   El componente `FlyerTrabajo` usa `bg-black bg-opacity-30`, evaluar si usar `bg-atracita/30`.
