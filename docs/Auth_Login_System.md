# Documentación Técnica: Sistema de Autenticación y Liquid Glass

**Fecha:** 10/02/2026
**Módulo:** Auth (Login)
**Versión:** 1.0

## 1. El Estándar Liquid Glass

El efecto "Liquid Glass" se utiliza para los contenedores principales de los formularios de autenticación, proporcionando una estética moderna, translúcida y adaptada a los temas claro y oscuro.

### Especificación Técnica

La clase CSS `.liquid-glass` consolida los siguientes estilos:

```css
/* src/modules/shared/presentation/styles/globals.css */
.liquid-glass {
  @apply rounded-[24px] border border-white/40 backdrop-blur-xl shadow-light-form;
}

.dark .liquid-glass {
  @apply border-white/10 shadow-dark-form;
}
```

**Tokens de Sombra (Tailwind Config):**
-   **Light Mode (`shadow-light-form`):** `0px 32px 40px 0px rgba(0, 0, 0, 0.1)`
-   **Dark Mode (`shadow-dark-form`):** `0px 32px 40px 0px rgba(0, 0, 0, 0.40)`

### Guía de Uso

Para aplicar este efecto a nuevos contenedores (ej. tarjetas de dashboard), simplemente añada la clase:

```tsx
<div className="liquid-glass p-10 flex flex-col ...">
  {/* Contenido */}
</div>
```

---

## 2. Componentes Sincronizados

### CustomInput (`src/modules/shared/presentation/components/ui/Input/CustomInput.tsx`)

Componente de entrada de texto altamente interactivo con validación visual y accesibilidad.

*   **Estados Visuales:**
    *   **Default:** Borde translúcido (`border-azul-m-500/40` light / `border-azul-m-200/40` dark).
    *   **Hover:** Borde sólido color institucional (`azul-m-500` / `azul-m-200`).
    *   **Focus:** Anillo de enfoque y borde activo (`focus-within:ring-1`).
    *   **Error:** Borde y texto rojo semántico (`text-red-500`, `border-red-500`) con prioridad visual.
    *   **Disabled:** Opacidad reducida (`opacity-50`) y cursor bloqueado.

*   **Accesibilidad (A11y):**
    *   **Floating Labels:** Las etiquetas flotan suavemente pero mantienen la asociación `htmlFor`.
    *   **ARIA:** `aria-invalid` y `aria-describedby` para comunicar errores a lectores de pantalla.
    *   **Auto-Complete:** Soporte nativo (`autoComplete` prop) para gestores de contraseñas.

### Botones (`src/modules/shared/presentation/components/ui/Button.tsx`)

Botones estandarizados con variantes específicas para la jerarquía visual de la página de Login.

*   **Variante "Ingresar" (`action`):**
    *   Fondo sólido institucional (`bg-azul-m-500`).
    *   Texto blanco.
    *   Feedback táctil en Hover/Press.
    *   **Disabled State:**
        *   Light Mode: `bg-azul-m-100` (#C8D4EB).
        *   Dark Mode: `bg-marfil-800` (#5A5956).
*   **Variante "Regístrate aquí" (`glass`):**
    *   Fondo transparente con efecto glass sutil.
    *   Borde translúcido.
    *   Texto color principal (`text-azul-m-500` / `text-azul-m-200`).
*   **Especificaciones Comunes:**
    *   Configuración: `rounded-full`.
    *   Tipografía: Open Sans, size `lg` (18px).
    *   **Loading State:** Animación SVG centrada (azul) que reemplaza al texto, manteniendo las dimensiones exactas del botón (48px height).

---

## 3. SEO & Intelligence (AIO)

Optimización para motores de búsqueda (SEO) e Inteligencia Artificial (AIO).

### Metadatos (`app/es/(no-auth)/iniciar-sesion/page.tsx`)

-   **Título:** "Iniciar Sesión | SwaplyAr - Tu plataforma de intercambio seguro"
-   **Descripción:** Enfocada en la seguridad y gestión de activos.
-   **Robots:** `index, follow, noarchive` (Previene caché de formularios sensibles).
-   **Canonical:** Apunta a la URL canónica oficial.

### Datos Estructurados (JSON-LD)

Se inyecta un esquema `WebPage` con una `potentialAction` de tipo `EntryPoint`:

```json
{
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Iniciar Sesión | SwaplyAr",
  "potentialAction": {
    "@type": "EntryPoint",
    "actionPlatform": "http://schema.org/DesktopWebPlatform",
    "urlTemplate": "https://swaplyar.com/es/iniciar-sesion"
  }
}
```

### Semántica y Accesibilidad

-   **Formulario:** Identificado semánticamente mediante `aria-labelledby` apuntando al título principal.
-   **Inputs:** Atributos `autoComplete="email"` y `autoComplete="current-password"` para facilitar el autocompletado seguro.
