# Documentación del Sistema Header & Botones (SwaplyAr)

**Fecha de Actualización:** 10/02/2026
**Versión del Sistema:** v2.0 (Refactor Pixel-Perfect)

## 1. Anatomía del Header

### Layout Estructural
El Header utiliza una arquitectura de **"Full-Width Background + Centered Content"**:
- **Contenedor Principal:** `w-full` (100% viewport width) para el fondo.
- **Contenedor de Contenido:** `max-w-[1204px]` centrado (`mx-auto`), alineando el logo y la navegación con la grilla central del diseño.

### Dimensiones Responsivas
Se establecieron alturas fijas para garantizar la consistencia en todos los dispositivos:
- **Desktop (lg):** `68px`
- **Tablet (md):** `57px`
- **Mobile:** `48px`

### Glassmorphism & Tema
El fondo aplica un efecto de desenfoque y transparencia condicional:
- **Light Mode:** `bg-marfil-50/80` (Casi blanco con transparencia).
- **Dark Mode:** `bg-atracita-700/80`.
- **Efecto:** `backdrop-blur-md` para el desenfoque del contenido subyacente.
- **Borde Inferior:** `border-b border-azul-m-100/20` para separación sutil.

---

## 2. Sistema de Botones (`Button.tsx`)

Se ha estandarizado el uso del componente `ui/Button` eliminando componentes legacy como `ShortButton`.

### Tipografía Estándar
- **Fuente:** Open Sans (`font-primary`)
- **Peso:** Semibold (`font-semibold` / 600)
- **Tamaño:** 18px (`text-[18px]`)

### Geometría
- **Forma:** Cápsula estricta (`rounded-full`).

### Variantes Implementadas

#### A. Variante `glass` (Iniciar Sesión)
Diseñada para fondos complejos o para acciones secundarias de alto nivel.
- **Estado Default:**
    - Fondo: `bg-transparent`
    - Borde: `1px` sólido, color `#012a8d` (Azul Institucional).
    - Texto: `#012a8d`.
- **Estado Hover:**
    - **Efecto Doble Anillo:** Se utiliza `outline` + `outline-offset-2` para crear un segundo anillo exterior sin afectar el layout.
    - Fondo: Se mantiene transparente (se eliminó la "sombra gris" anterior).
- **Dark Mode:**
    - Color ajustado a **Marfil 1 (#EBE7E0)** para texto y bordes.

#### B. Variante `action` (Registrarse)
Botón primario de llamada a la acción (CTA).
- **Estado Default:**
    - Fondo: `#012a8e` (Azul Profundo).
    - Texto: Blanco (`#fffffb`).
    - Borde: Transparente (para igualar tamaño de caja con hover).
- **Estado Hover:**
    - Fondo: `#012a8e` (Mismo color).
    - **Efecto Doble Anillo:** Identico al glass (outline azul separado).
- **Estado Disabled:**
    - Fondo: `#90b0fe` (Azul Claro).
    - Opacidad visual calculada sin usar `opacity` CSS para mantener legibilidad.
    - Cursor: `not-allowed`.
- **Estado Loading:**
    - Muestra un **SVG animado** (Spinner) que hereda el color del texto (`currentColor`).

---

## 3. Assets Vectoriales

### Logo
- Se migró de formatos de imagen rasterizada (PNG) a **SVG** para el isotipo y logotipo.
- Garantiza nitidez perfecta en pantallas Retina y escalado fluido en animaciones.

### Loader
- Integrado directamente en `Button.tsx` como un SVG.
- Animación de rotación infinita (`animate-spin`).
- Optimizado para no causar reflows al aparecer.

---

## 4. Alineación y Espaciado
- **Gap entre Botones Auth:** 8px.
- **Gap entre Links de Navegación:** 6px (Controlado via NavbarLanding.tsx).
