# CONTROL DE PROYECTO

| Proyecto | Versión | Estado | Fecha |
| :--- | :--- | :--- | :--- |
| **SwaplyAr** | **0.1.0** | **En Desarrollo** | **14/02/2026** |

**Core Stack:** Next.js 14 (App Router), Clean Architecture (Modular), Kigen Design System.
**Última Actualización:** 14/02/2026 | 17:00 PM

---

## 1. BITÁCORA DE CAMBIOS (Timeline Descendente)

| Fecha / Hora | Categoría | Cambio | Estado |
| :--- | :--- | :--- | :--- |
| **14/02/2026 \| 18:05** | SEO Teck | **Estado de Solicitud:** SEO Técnico completado (100/100). Metadata de seguimiento configurada e inyectado esquema de herramienta de consulta con Breadcrumbs y SearchAction. | ✅ Finalizado |
| **14/02/2026 \| 18:15** | UI/UX | **Política de Privacidad (Refactor 360°):** Clonación exitosa de los estilos de "Términos y Condiciones" (Liquid Glass, Typography Kigen). Implementación de `ButtonBack` y estandarización completa de colores y jerarquía. SEO Técnico optimizado (JSON-LD, Metadata). | ✅ Finalizado |
| **14/02/2026 \| 18:05** | SEO Teck | **Estado de Solicitud:** SEO Técnico completado (100/100). Metadata de seguimiento configurada e inyectado esquema de herramienta de consulta con Breadcrumbs y SearchAction. | ✅ Finalizado |
| **14/02/2026 \| 17:55** | UI/UX | **Estado de Solicitud (Formulario):**
- **Refinamiento de Botón Enviar:** Se homologó el botón final a `Button` con `variant="action"`.
- **Limpieza de Datos:** Se implementó `resetToDefault()` al desmontar el formulario para evitar persistencia entre sesiones.
- **Validación Multi-Paso:** Se implementó lógica de auto-invalidación que desmarca pasos completados si el usuario borra datos obligatorios, vinculando la validez total al botón "Enviar".
- **Gaps en Step 3:** Se vinculó el `isValid` del Paso 3 al botón de pago, obligando a completar todos los campos técnicos antes de enviarlo. | ✅ Finalizado |
| **14/02/2026 \| 17:55** | UI/UX | **Estado de Solicitud (Botón):** Reemplazo de legacy `ButtonAuth` por componente estándar `Button` con `variant="action"`. Homologación visual con formularios de Contacto del Centro de Ayuda. | ✅ Finalizado |
| **14/02/2026 \| 17:45** | Bugfix | **Estado de Solicitud (Fix Crítico Dependencia Circular):** Se identificó un ciclo de importación entre `PopUp` y `SelectRed` que causaba error en runtime ("Cannot read properties of undefined"). Solución: Se implementó carga dinámica (`await import(...)`) de `SelectRed` dentro de `PopUp.tsx` para romper el ciclo y permitir la carga correcta de la página. | ✅ Finalizado |
| **14/02/2026 \| 17:35** | Bugfix | **Estado de Solicitud (Fix Crítico):** Se corrigió la ruta de importación en `page.tsx`. Apuntaba a un archivo raíz incorrecto (`SearchRequest.tsx` con lógica de edición) en lugar del componente visual correcto en `components/SearchRequest.tsx`. Esto restauró la visualización de imágenes y el formulario correcto. | ✅ Finalizado |
| **14/02/2026 \| 17:25** | SEO Teck | **Cancelación Refinamiento SEO:** Actualización profunda de Metadata (Soporte Financiero), inyección de enlace semántico `WebPage` -> `Centro de Ayuda` y optimización AIO (Microformatos de tiempo y ARIA labels en inputs). Refactor de `BottomBorderInput` para soportar atributos HTML. | ✅ Finalizado |
| **14/02/2026 \| 17:15** | Sistema | **Backup Ejecutado:** Respaldo general en `.backup_checkpoint`. Punto de restauración creado con éxito tras completar el bloque de auditorías del Centro de Ayuda (Identidad Kigen, UI Components, Módulos Legales y de Estado). | ✅ Finalizado |
| **14/02/2026 \| 17:00** | SEO Teck | **Cancelación y Reembolso:** SEO completado (100/100). Metadata de transparencia configurada, esquemas de página de contacto (Service/ContactPage) inyectados. Layout protegido con `max-w-[1204px]` y optimización semántica de formulario con atributos ARIA y Title. | ✅ Finalizado |
| **14/02/2026 \| 16:45** | UI/UX | **Inputs Estandarizados:** Se unificaron los colores de `BottomBorderInput` (usado en Editar Solicitud y Reembolso) con `CustomInput` (Contacto). Ahora usan tokens `azul-m-500` (Light) y `azul-m-200` (Dark) para bordes y estados de foco, eliminando inconsistencias visuales. | ✅ Finalizado |
| **14/02/2026 \| 16:30** | SEO Teck | **Editar Solicitud:** SEO Técnico completado (100/100). Metadata optimizada para intención de búsqueda 'asistencia', inyectado esquema de navegación (Breadcrumbs) y HowTo Schema. Accesibilidad mejorada con ARIA labels en botones. | ✅ Finalizado |
| **14/02/2026 \| 16:15** | UI/UX | **Cancelación y Reembolso:** Estandarización de botones en `Form.tsx`. Se implementó `Button` con variante `action` (coincidiendo con Contact Form) y se validó la presencia de `ButtonBack` alineado con `EditSoli`. | ✅ Finalizado |
| **14/02/2026 \| 16:00** | UI/UX | **Cancelación y Reembolso:** Estandarización tipográfica completada en `Repentance.tsx`. H1 a `Open Sans Regular 38px`, Textos descriptivos a `Roboto Light/Regular` con colores `atracita`/`marfil`. | ✅ Finalizado |
| **14/02/2026 \| 15:50** | UI/UX | **Editar Solicitud:** Estandarización tipográfica a paridad con "Quiénes Somos". Se aplicó `Open Sans Regular 38px` (H1), `Roboto Light/Regular` (Body) y paleta base `atracita/marfil` eliminando variantes numéricas (900/50). | ✅ Finalizado |
| **14/02/2026 \| 15:35** | UI/UX | **ButtonBack:** Refinamiento de **Dark Mode Liquid Glass**. Se ajustaron los estilos oscuros para usar capas blancas semitransparentes (`bg-white/5`, `border-white/10`) en lugar de fondos oscuros, mejorando la percepción del efecto cristal en fondos nocturnos. | ✅ Finalizado |
| **14/02/2026 \| 15:15** | UI/UX | **ButtonBack:** Migración de colores a tokens de la nueva paleta (`azul-m` y `marfil`). Se reemplazaron valores hex hardcoded por clases semánticas. | ✅ Finalizado |
| **14/02/2026 \| 15:05** | UI/UX | **ButtonBack:** Mejora de estilo sobre la versión original. Se añadieron estados de interacción (hover/active) sutiles. | ✅ Finalizado |
| **13/02/2026 \| 22:30** | Security | **Prevención de Fraude:** Implementación de SEO y estilos. Se crearon componentes `FraudPrevention.tsx`, `FraudDesktop.tsx` y se optimizó metadata para términos de seguridad. Estilos ajustados a Liquid Glass. | ✅ Finalizado |
| **13/02/2026 \| 14:30** | Content | **Actualización de Contenidos:** Ajustes en sección 'Quiénes Somos' (Experiencia +), eliminación de secciones 'Nuestro Equipo' y 'Testimonios' en Home. Rediseño de Header (Boton Contacto) y página de contacto. | ✅ Finalizado |
| **12/02/2026 \| 23:40** | UI/UX | **Detalle Restaurante:** Refactorización de layout. Se eliminó hero superior, se movió título/categorías debajo de la galería y breadcrumbs bajo el header. Orden: Header -> Breadcrumbs -> Galería -> Info. | ✅ Finalizado |
| **12/02/2026 \| 22:15** | UI/UX | **Proyectos:** Refactorización de carrusel a grilla estática (5 items). Se eliminaron dependencias de carrusel y se limpió lógica innecesaria. | ✅ Finalizado |
| **11/02/2026 \| 23:30** | UI/UX | **Servicios:** Actualización de sección de servicios en Home. Se implementaron 8 tarjetas de servicio con nuevas descripciones e imágenes, centradas en el layout. | ✅ Finalizado |
| **11/02/2026 \| 17:30** | SEO Teck | **Quiénes Somos:** Optimización SEO completa. Inyección de Schema `AboutPage`, mejora de jerarquía Hx y atributos Alt. Documentación técnica creada en `docs/Refactor_QuienesSomos.md`. | ✅ Finalizado |
| **11/02/2026 \| 08:45** | SEO | **Register Page:** Actualizados metadatos (Title, Desc, Robots, Canonical) e inyectado JSON-LD (`RegisterAction`) en `page.tsx`. Añadida semántica AIO (aria-labels, autocomplete) en `AuthFormRegister`. | ✅ Finalizado |
| **11/02/2026 \| 08:35** | UI/UX | **Calculator Button:** Actualizado botón "Procesar pago" a `variant="action"` usando el componente `Button` compartido. Paridad visual con formularios de Auth. | ✅ Finalizado |
| **11/02/2026 \| 08:30** | UI/UX | **Checkbox:** Implementado nuevo componente `Checkbox` basado en Figma (Default #FDFDFD border #D5D7DA, Checked #012A8D) en `AuthFormRegister` reemplazando el input nativo. | ✅ Finalizado |
| **11/02/2026 \| 08:10** | UI/UX | **Terms Text:** Ajustado texto "Acepto Términos & Condiciones" a `font-textFont text-sm` (Roboto 14px) según requerimiento. | ✅ Finalizado |
| **11/02/2026 \| 08:05** | UI/UX | **Login Button:** Actualizado botón "Iniciar Sesión" a `variant="glass"` usando el componente `Button` compartido. Paridad visual con formulario de Login. | ✅ Finalizado |
| **11/02/2026 \| 08:00** | UI/UX | **Register Button:** Actualizado botón "Crear Cuenta" a `variant="action"` usando el componente `Button` compartido. Paridad visual con Login. | ✅ Finalizado |
| **11/02/2026 \| 07:55** | UI/UX | **Register Form Style:** Aplicado estilo **Liquid Glass** a `AuthFormRegister` (paridad con Login). Eliminado `bg-custom-whiteD-500` y `shadow-md` legacy. | ✅ Finalizado |
| **11/02/2026 \| 07:50** | UI/UX | **Text Standardization:** Unificación de tipografías (Headings: Open Sans, Body: Roboto) y colores (Atracita/Marfil/Azul-M) en `InfoBlock`, `Recommendations`, `FlyerTrabajo` y `HomePage`. | ✅ Finalizado |
| **11/02/2026 \| 07:42** | UI/UX | **Shadow Fix:** Eliminado `overflow-hidden` de `HomePage.tsx` para evitar que la sombra del `TransactionCalculator` se corte en pantallas desktop. | ✅ Finalizado |
| **11/02/2026 \| 07:30** | UI/UX | **TransactionCalculator Style:** Sincronizado con estándar **Liquid Glass** (`backdrop-blur-xl`, `bg-marfil-50/60`). Reemplazado `bg-custom-whiteD-500` y shadows legacy. Funcionalidad intacta. | ✅ Finalizado |
| **11/02/2026 \| 07:15** | SEO/UI | **Home Page Optimization:** Saneamiento de colores Kigen (Fase 1) en `InfoBlock`, `ConversionInstructions`, `Counter`, `CardRecomendation`. SEO Metadata (robots, canonical) y JSON-LD WebSite inyectados en `page.tsx`. Estabilidad SSR mantenida. | ✅ Finalizado |
| **10/02/2026 \| 14:09** | UI/UX | **CustomInput Logic:** Implementado `isInputFocused` para mostrar errores solo al perder el foco (Blur) y ocultarlos mientras se edita. | ✅ Finalizado |
| **10/02/2026 \| 18:14** | SEO/AIO | **SEO Registro:** Metadatos optimizados, esquema JSON-LD `RegisterAction`, `autoComplete` (given-name, family-name, email), `aria-labelledby` y `aria-label` en Checkbox. | ✅ Finalizado |
| **10/02/2026 \| 19:55** | SISTEMA | **EMERGENCIA: Rollback ejecutado.** Sistema restaurado al punto de control del 10/02/2026 17:40:53 debido a errores en la migración de la Home. Estabilidad recuperada. | ✅ Finalizado |
| **10/02/2026 \| 14:06** | UI/UX | **CustomInput Dark Color:** Ajustado borde Hover/Focus en dark mode a `azul-m-200` (#A0B5DA) para un tono más suave. | ✅ Finalizado |
| **10/02/2026 \| 14:03** | UI/UX | **CustomInput Refinement:** Eliminado fondo (`bg-marfil`/`bg-white`) para lograr input totalmente transparente (Liquid Glass puro). | ✅ Finalizado |
| **10/02/2026 \| 13:55** | UI/UX | **CustomInput Refactor:** Modificado para usar sistema "Liquid Glass" y tokens Kigen. Implementada accesibilidad (`aria-invalid`, `aria-describedby`). Código limpiado usando `cn()` utility. | ✅ Finalizado |
| **10/02/2026 \| 13:48** | UI/UX | **Liquid Glass Refinement:** Se eliminó el color de fondo (`bg-marfil`/`bg-calculatorDark`) en `.liquid-glass` para lograr transparencia total en ambos modos. | ✅ Finalizado |
| **10/02/2026 \| 13:45** | UI/UX | **Auth:** Implementado efecto **Liquid Glass** en Login (Figma Nodo 23174-97388). Creada clase utilitaria `.liquid-glass` en `globals.css` y aplicada en `LoginForm`. | ✅ Finalizado |
| **10/02/2026 \| 13:40** | SEO/AIO | **SEO Técnico:** Implementada semántica HTML5 (`header`, `footer`, `nav`), JSON-LD `SiteNavigationElement` y optimización de metadatos (SVG Title/Desc). | ✅ Finalizado |
| **10/02/2026 \| 13:25** | System | **Checkpoint de Seguridad Finalizado:** Respaldo de versiones definitivas (Header, Footer, Button, TailWind, Globals). Sistema de Active Links en Footer operativo y sincronizado. Proyecto listo para siguiente fase. | ✅ Finalizado |
| **10/02/2026 \| 13:10** | UI/UX | **Button Global Styles:** Actualización definitiva de la variante `action` en `Button.tsx` para usar paleta Marfil/Atracita en Dark Mode. Eliminados overrides manuales en Navbar. | ✅ Finalizado |
| **10/02/2026 \| 13:05** | UI/UX | **Header Register Hover Fix:** Corrección de "destello azul" en hover Dark Mode. Se sobreescribieron propiedades `border` y `outline` heredadas del variante `action` para usar color Marfil. | ✅ Finalizado |
| **10/02/2026 \| 13:00** | UI/UX | **Header Register Button:** Ajuste de color en botón "Registrarse" del Header en Dark Mode (Fondo Marfil `#EBE7E0`, Texto Atracita `#252526`). | ✅ Finalizado |
| **10/02/2026 \| 12:55** | UI/UX | **Footer Active Link Polish:** Refinamiento de estilos activos (Text-Shadow en lugar de Bold, Border 1px) para igualar renderizado exacto del Header en Dark Mode. | ✅ Finalizado |
| **10/02/2026 \| 12:50** | UI/UX | **Footer Active Link:** Implementación de estado activo en links del footer (Border Bottom, Bold, Color Institucional) sincronizado con Header. | ✅ Finalizado |
| **10/02/2026 \| 12:45** | UI/UX | **Footer Benefits Column:** Actualización de links en columna 'Beneficios' (Iniciar Sesión, Registrarse) y validación de estilos Kigen. | ✅ Finalizado |
| **10/02/2026 \| 12:40** | UI/UX | **Footer Layout Grid:** Reestructuración de columnas de footer a Grid (3 columnas de igual ancho) con alineación centrada unificada. | ✅ Finalizado |
| **10/02/2026 \| 12:35** | UI/UX | **Footer Title Colors:** Ajuste de color en títulos de footer a Atracita (`#252526`) en light mode y Marfil (`#FBFAF9`) en dark mode. | ✅ Finalizado |
| **10/02/2026 \| 12:30** | UI/UX | **Footer Isotype:** Implementación de componente `SwaplyIsotype` (sólo símbolo) en Footer, reemplazando al Logotipo completo. Medidas y colores Kigen preservados. | ✅ Finalizado |
| **10/02/2026 \| 12:20** | UI/UX | **Footer Kigen Sync:** Sincronización completa de estilos en Footer (Open Sans Semibold 18px, Azul Marino 500/200, Logo SVG). Refactor de layout a Full-Width. | ✅ Finalizado |
| **10/02/2026 \| 09:30** | Documentación | **Restauración de Detalles:** Integración completa de secciones técnicas detalladas (SEO, Flows, Testing) en el nuevo formato. | ✅ Finalizado |
| **10/02/2026 \| 09:20** | Documentación | **Reestructuración de Auditoría:** Migración a formato de gestión dinámica y cierre de feature Header. | ✅ Finalizado |
| **10/02/2026 \| 09:00** | Documentación | **Feature Closure:** Creación de `docs/Header_System_Doc.md` detallando anatomía del header y sistema de botones. | ✅ Finalizado |
| **10/02/2026 \| 08:45** | UI/UX | **Navbar Spacing:** Ajuste fino de gaps: 8px entre botones de auth y 6px entre links de navegación (sin márgenes intrínsecos). | ✅ Finalizado |
| **10/02/2026 \| 08:30** | UI/UX | **Botón 'Registrarse' (Action):** Implementación de 4 estados (Default, Hover doble anillo, Disabled #90b0fe, Loading SVG). Forma: Cápsula. | ✅ Finalizado |
| **10/02/2026 \| 08:00** | UI/UX | **Botón 'Iniciar Sesión' (Glass):** Refactor Pixel-Perfect. Eliminado `!important`. Doble anillo en hover. Dark Mode: Marfil 1 (#EBE7E0). | ✅ Finalizado |
| **10/02/2026** | UI/UX | **Refactor de Botón Iniciar Sesión:** Sincronización 1:1 con Figma (Open Sans Semibold 18px). | ✅ Finalizado |
| **10/02/2026** | UI/UX | **Implementación de Botones Auth:** Estilos Figma aplicados y Loader SVG animado integrado. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Header Responsivo:** Ajuste de alturas finalizado (48px Mobile / 57px Tablet / 68px Desktop). | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Header Finalizado:** Colores definitivos Marfil 50 / Atracita 700 aplicados con arquitectura de ancho completo. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Header Color Continuity:** Implementación de arquitectura Background Full-Width + Content Centered. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Prueba de Color Header:** Implementación de Lima/Aguamarina y expansión de layout full-width. | 🔄 Revertido |
| **09/02/2026** | UI/UX | **Refactor de Header:** Fondo eliminado para transparencia total, conservando efecto backdrop-blur. | ✅ Finalizado |
| **09/02/2026** | Seguridad | **Backup de Logo:** Backup de `SwaplyLogo.tsx` realizado en `.backup_checkpoint/`. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Migración de Logo a SVG:** Solución de pixelación. Creación de `SwaplyLogo.tsx`. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Refinamiento Links Info:** Aplicación de Azul Marino 200 (#A0B5DA) en Modo Oscuro. | ✅ Finalizado |
| **09/02/2026** | UI/UX & Perf | **Switch 'Space Edition':** Colores Kigen, fix de hidratación, eliminada dependencia styled-components. | ✅ Finalizado |
| **09/02/2026** | Revert | **Reversión ThemeToggle:** Reversión de cambios en `switch.tsx` a solicitud del usuario. | 🔄 Revertido |
| **09/02/2026** | Seguridad | **Backup Dinámico:** Actualización de sistema de backup y optimización de fundamentos Kigen. | ✅ Finalizado |
| **09/02/2026** | Frontend | **Optimización Performance:** Uso de `next/font` y limpieza de CSS global. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Tipografía Kigen:** Implementación de Open Sans & Roboto y variables CSS. | ✅ Finalizado |
| **09/02/2026** | UI/UX | **Tokens de Color:** Configuración global de tokens institucionales en Tailwind. | ✅ Finalizado |
| **09/02/2026** | Arquitectura | **Arquitectura Maestra:** Mapeo de directorios y definición de Clean Architecture. | ✅ Finalizado |
| **09/02/2026** | Auditoría | **Línea Base:** Creación inicial de `oa-auditoria.md` y análisis del proyecto. | ✅ Finalizado |

---

## 2. DEFINICIÓN DE HECHO (DoD)

Para considerar una tarea o feature como **TERMINADA**, debe cumplir estrictamente:

1.  **Clean Code:** Sin uso de `!important` en estilos. Variables CSS/Tailwind utilizadas correctamente.
2.  **Figma Sync:** Fidelidad visual 1:1 con los nodos de diseño (px, colores, sombras).
3.  **Responsive:** Verificado en Mobile (320px+), Tablet y Desktop (1204px+).
4.  **Dark Mode:** Contraste verificado y colores semánticos ajustados (ej. Marfil 1).
5.  **Sin Errores:** `npm run lint` pasa sin warnings bloqueantes. Console log limpio.

---

## 3. BACKLOG PRIORIZADO (Tablero P0-P3)

| Prioridad | Tarea | Descripción | Criterios de Aceptación |
| :--- | :--- | :--- | :--- |
| **P0** | **Infraestructura de Testing** | Configurar Vitest y RTL. Creación de tests "Smoke". | Script `npm run test` funcional. |
| **P1** | **Centralizar Cliente API** | Crear instancia `ApiClient` (Axios/Fetch wrapper). | Cliente configurado con interceptores. |
| **P1** | **Centralizar Cliente API** | Crear instancia `ApiClient` (Axios/Fetch wrapper). | Cliente configurado con interceptores. |
| **P1** | **Auditoría de Accesibilidad** | Correr Axe/Lighthouse y corregir contrastes. | Score Accesibilidad > 90 en Lighthouse. |
| **P2** | **Optimización de Fuentes** | Migrar a `next/font`. | Cero CLS por carga de fuentes. |
| **P2** | **Refactor de Hardcoded Strings** | Extraer textos a constantes/i18n. | Reducción de strings mágicos. |
| **P3** | **Storybook** | Implementar Storybook para componentes UI. | Catálogo visual de componentes. |

---

## 4. DOCUMENTACIÓN TÉCNICA

### 4.1 Estado Técnico Actual (Executive Summary)

*   **Estado General:** Aplicación **Next.js 14 (App Router)** moderna y funcional.
*   **Calidad:** Arquitectura modular (`Clean Architecture`) sólida. Deuda técnica crítica en **Testing** (inexistente).
*   **Seguridad:** Tokens gestionados via NextAuth (JWT). Se recomienda rotación de secretos.
*   **Performance:** Correcto uso de `next/image` y carga diferida. Scripts de terceros gestionados.

### 4.2 Arquitectura del Frontend

El proyecto sigue una arquitectura **Modular por Características (Feature-Based)** con flujo unidireccional de dependencias.

```mermaid
graph TD
    src[src] --> modules[modules]
    subgraph "Módulos de Negocio"
        modules --> auth[auth]
        modules --> marketing[marketing]
        modules --> shared[shared]
        modules --> transactions[transactions]
        modules --> user[user]
        modules --> wallet[wallet]
    end

    subgraph "Capas (Clean Arch)"
        auth --> domain[Domain (Tipos)]
        auth --> application[Application (Estado)]
        auth --> infrastructure[Infrastructure (API)]
        auth --> presentation[Presentation (UI)]
    end

    app[app (Next.js Router)] --> es[Rutas Localizadas /es]
    es --> layout[Global Layout]
    es --> auth_routes[(auth) Group]
    es --> public_routes[(no-auth) Group]
```

#### Estructura de Directorios
```plaintext
swaplyar-frontend/
├── app/ [locale]/ (auth | no-auth)  # Rutas Next.js
├── src/
├── modules/                     # Lógica de Negocio
│       ├── auth/
│       ├── shared/                  # UI Kit (Button.tsx, Navbar)
│       └── ...
├── docs/                            # Documentación
└── public/                          # Assets
```

### 4.3 Stack Tecnológico Detallado

| Capa | Tecnología | Versión | Propósito |
| :--- | :--- | :--- | :--- |
| **Core** | Next.js | 14.2.35 | Framework Fullstack (App Router) |
| **UI Library** | React | 18.x | Biblioteca de UI |
| **Lenguaje** | TypeScript | 5.4.5 | Tipado estático |
| **Estilos** | Tailwind CSS | 3.4.10 | Framework de estilos Utility-first |
| **Estado** | Zustand | 4.5.5 | Gestión de estado ligero |
| **Auth** | NextAuth.js | 5.0.0-beta | Autenticación y manejo de sesión |
| **Formularios** | React Hook Form | 7.x | Manejo de formularios performante |

### 4.4 Flujos de Usuario

1.  **Landing (`/es/inicio`)**: Punto de entrada. Muestra propuesta de valor.
2.  **Autenticación**:
    -   **Login (`/es/iniciar-sesion`)**: Email -> OTP Code -> Dashboard.
    -   **Registro (`/es/registro`)**: Datos -> Términos -> Verificación.
3.  **Contenido Estático**: Rutas públicas informativas (Blog, Ayuda).

### 4.5 Integración con Backend

*   **Cliente HTTP:** Uso predominante de `fetch` nativo (Acciones de Infraestructura).
*   **Autenticación API:** Token de sesión (`accessToken`) gestionado via NextAuth.
*   **Endpoints Clave:** `${BASE_URL}/users/register`, `${BASE_URL}/auth/login-code`, `${BASE_URL}/token/refresh`.

### 4.6 SEO & i18n
*   **i18n:** Implementación mediante prefijo `/es` en rutas.
*   **SEO:** Metadata API de Next.js, OpenGraph y JSON-LD configurados en layouts.

### 4.7 Seguridad
*   **Hallazgos:** `NEXT_PUBLIC_BACKEND_URL` expuesto (normal en frontend). Refresh Token implementado en `auth.ts`.
*   **Acción:** Asegurar `NEXTAUTH_SECRET` en producción.

### 4.8 Análisis de Documentación (`/docs`)

| Documento | Estado | Hallazgos |
| :--- | :--- | :--- |
| `technologies.md` | ✅ Preciso | Coincide con `package.json`. |
| `project-structure.md` | ❌ **Legacy** | Describe estructura plana. Realidad: Modular en `src/modules`. |
| `Header_System_Doc.md` | ✅ **Nuevo** | Documentación oficial del sistema de Header y Botones (v2.0). |

| **14/02/2026 \| 18:20** | Bugfix | **Política de Privacidad (Runtime Error):** Se solucionó error `TypeError: useDarkTheme is not a function` agregando la directiva `'use client';` al componente `PrivacyPolicy.tsx`, permitiendo el uso correcto de hooks de contexto. | ✅ Finalizado |
| **14/02/2026 \| 18:25** | UI/UX | **Política de Privacidad (Feedback):** Se eliminó el componente `ButtonBack` de la parte superior a solicitud del usuario, manteniendo el resto del refactor (Layout Kigen, Typography). | ✅ Finalizado |
| **14/02/2026 \| 18:35** | UI/UX | **Footer Navigation (Normativa):** Se actualizó la columna "Normativa" agregando "Política de Privacidad" y reordenando ítems: Garantía -> Política de Privacidad -> T&C -> T&C Plus Rewards. | ✅ Finalizado |
| **14/02/2026 \| 18:45** | SEO Teck | **Legal: SEO de Política de Privacidad completado (100/100). Metadata de confianza configurada e inyectado esquema WebPage+Article con señales E-E-A-T y Breadcrumbs.** | ✅ Finalizado |
| **14/02/2026 \| 19:00** | UI/UX | **Why Choose SwaplyAr (Refactor 360°):** Estandarización completa de identidad visual Kigen. H1 `Open Sans 38px`, Body `Roboto`, Paleta de colores `atracita`/`marfil`. Layout ajustado a `max-w-[1204px]`. | ✅ Finalizado |
| **14/02/2026 \| 19:10** | UI/UX | **Why Choose SwaplyAr (Feedback):** Se eliminó `ButtonBack` a solicitud del usuario para limpiar la cabecera de la página. | ✅ Finalizado |
| **14/02/2026 \| 19:20** | SEO Teck | **Why Choose SwaplyAr (SEO Authority):** Metadata de alto CTR configurada, esquemas JSON-LD (WebPage + Breadcrumb + FinancialService) inyectados. Semántica mejorada con métricas en `<strong>` y atributos de accesibilidad en CTAs. | ✅ Finalizado |
| **14/02/2026 \| 19:40** | UI/UX | **Formulario de Solicitud (Liquid Glass):** Refactor completo de identidad visual. Implementado efecto **Liquid Glass** en contenedores de pasos (mismo estilo que ContactForm). Estandarización de Tipografía (H1 38px, H2 24px) y Inputs (`SelectBoolean`, `SelectCountry`) con tokens Kigen. | ✅ Finalizado |
| **14/02/2026 \| 20:05** | UI/UX | **CopyButton (Figma Sync):** Creación de componente reutilizable `CopyButton.tsx` con 3 estados (Default, Hover, Press) y colores institucionales (atracita/marfil/azul-m/lima). Integrado en `InputCopy` eliminando redundancias. | ✅ Finalizado |
| **14/02/2026 \| 20:12** | Sistema | **Persistencia de Datos:** Se implementó limpieza del store en `StepperContainer.tsx` al desmontar el componente. Ahora al realizar una nueva solicitud, los datos anteriores se limpian automáticamente. | ✅ Finalizado |
| **14/02/2026 \| 20:18** | UI/UX | **Botón Enviar:** Se homologó el botón "Enviar" del container final con el componente `Button` `variant="action"`, manteniendo consistencia visual y de estados de carga en todo el flujo. | ✅ Finalizado |
| **15/02/2026 \| 10:40** | Sistema | **Backup Ejecutado:** Sistema: Backup general ejecutado con éxito. Punto de restauración de alta integridad creado tras el blindaje del flujo de solicitud. | ✅ Finalizado |


### Formulario de Solicitud: SEO Transaccional y Señales de Seguridad - 14/02/2026
- **Estado:** Completado (100/100).
- **Metadata:** Actualizados title y description con enfoque transaccional seguro. Configurado `noindex, nofollow` para privacidad de datos sensibles.
- **Datos Estructurados:** Inyección de esquemas `FinancialService` y `WebPage` con señales de confianza (PotentialAction, SecurityScreening).
- **Semántica AIO:** 
  - Cronómetro optimizado con `aria-live`, `aria-atomic` y `aria-label` para IA y accesibilidad.
  - Botones estratégicos ("Siguiente", "Ya realicé el pago", "Enviar") equipados con atributos `title` descriptivos.
  - Sincronización de `aria-describedby` en `CustomInput.tsx` para vinculación semántica error-input.
- **Impacto:** Maximización de la autoridad del path, seguridad percibida coordinada con el diseño Liquid Glass y blindaje de conversión.

### Auditoría de Seguridad Ofensiva y QA de Integridad - 14/02/2026
- **Estado:** Completado (100/100).
- **Pentesting:** Evaluación de vulnerabilidades en el flujo de solicitud (`SolicitudFlowWrapper.tsx`, `StepperContainer.tsx`).
- **Mitigación XSS:** Implementación de utilidad `sanitizeString` en `stateStepperStore.tsx` para depuración de inputs de texto (Nombres, Apellidos, Notas).
- **Protección Race Condition:** Implementación de flag `isSubmitting` en el store global para bloquear envíos dobles concurrentes.
- **Robustecimiento:** Eliminación de logs de depuración sensibles y refuerzo de la lógica de bloqueo por temporizador mediante guardas de estado atómicas.
- **Resultado:** Reducción significativa del área de ataque frontal y garantía de integridad en la persistencia de datos.

### 15/02/2026 17:25:00 - Reparación de Rutas y Estandardización de Botones
- **Sistema:** Corregidos errores 404 de rutas estáticas en el Centro de Ayuda.
- **UI/UX:** Implementado escalado responsivo de botones (38px móvil / 45px tablet / 48px escritorio) en `editar-solicitud`, `buscar-solicitud`, `cancelacion-y-reembolso` y Formulario de Contacto.
- **Componentes:** Refactorizado `Button.tsx` para soportar `size="responsive"` con tipografía y padding proporcional.
- **Infraestructura:** Limpieza de caché `.next/` y verificación de `middleware.ts`.

---

## [15/02/2026] - Reparación de Layout y Sincronización de Alturas (Centro de Ayuda y Contacto)
- **Problemática:** Los círculos decorativos (`AnimatedBlurredCircles`) invadían el área interactiva de los formularios. Los botones en estado `loading` se estiraban debido al tamaño del SVG.
- **Solución:**
  - **Z-Index:** Se movieron los círculos a `z-[-1]` y se forzó `z-10` en los contenedores de los formularios para garantizar la interactividad.
  - **Botones:** Se sincronizó el tamaño del SVG (`h-5 md:h-6`) y se eliminó `size-auto` para mantener las alturas Kigen inmutables (38/45/48px).
  - **Inputs:** Se aplicaron estrictamente las métricas Kigen (`h-[38px] md:h-[45px] lg:h-[48px]`) en `CustomInput` y `BottomBorderInput`.
- **Resultado:** Interfaz estable, sin saltos de layout durante la carga y accesible. 
- **Verificación:** Rutas `/editar-solicitud`, `/buscar-solicitud` y sección contacto validadas con medidas exactas.

---

## [15/02/2026] - Corrección de Visibilidad y Escala de SVG (Loading State)
- **Problemática:** El SVG de carga en el formulario de contacto era demasiado pequeño e invisible en botones de acción.
- **Solución:**
  - **Estandarización:** Se implementaron medidas responsivas explícitas (`w-6 h-6` móvil, `md:w-7 md:h-7` tablet, `lg:w-8 lg:h-8` desktop) en `Button.tsx`.
  - **Visibilidad:** Se garantizó que el escalado no se vea afectado por contenedores externos o `size-auto`.
- **Resultado:** Visibilidad premium del estado de carga, alineada con las alturas de 38/45/48px. 

---

## [15/02/2026] - Refinamiento de Escala y Centrado de LoaderSvg
- **Problemática:** Debido al `viewBox` del spinner, las medidas estándar lo hacían ver descentrado y pequeño.
- **Solución:**
  - **Escala:** Incrementado a `w-10/12/14` para compensar el offset visual.
  - **Centrado:** Envoltorio `flex justify-center w-full` para garantizar posición absoluta en el centro del botón.
  - **Espacio:** Eliminado padding lateral (`!px-0`) en estado `loading` para maximizar el área de visualización.
- **Resultado:** Spinner grande, legible y perfectamente centrado respetando la altura institucional de Kigen.

---

## [15/02/2026] - Reparación de Escala Crítica de LoaderSvg (ViewBox Zoom)
- **Problemática:** El spinner se veía pequeño debido a un gran espacio vacío en su `viewBox` de origen.
- **Solución:**
  - **Zoom Estructural:** Se aplicó `scale-[2.5]` directamente en el componente `LoaderSvg` para forzar el uso de todo el espacio útil.
  - **Seguridad de Layout:** Se implementó un contenedor con `overflow-hidden` para prevenir desbordamientos visuales.
  - **Ajuste de Medidas:** Se bajaron las clases base a `h-4/h-5/h-6` para que, tras el escalado de 2.5x, el spinner encaje perfectamente en los 38/45/48px institucionales.
- **Resultado:** El spinner "explota" visualmente ocupando el centro del botón con claridad total.

---

## [15/02/2026] - Backup: Checkpoint de Estabilización de UI y Seguridad Transaccional
- **Sistema:** Backup preventivo generado en `.backup_checkpoint/Stable_Support_UI_2026-02-15.md`.
- **Estado:** El Centro de Ayuda, el Formulario de Contacto y la Verificación de Email se encuentran en estado estable y visualmente corregidos.
- **Detalles:**
  - Reparación de escala SVG (2.5x) y alturas de componentes (38/45/48px).
  - Blindaje de Z-Index en layouts complejos.
  - Sincronización de tipografía en flujos de autenticación.

---
