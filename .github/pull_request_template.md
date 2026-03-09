## Descripción

> 🎯 **¿Qué incluye esta PR?**
>
> - **Contexto:** ¿Qué problema o necesidad resuelve esta PR?
> - **Cambios realizados:** Explica brevemente las modificaciones más importantes.
> - **Impacto:** ¿Qué efectos tendrá este cambio? (ej. nuevas funcionalidades, bugs solucionados).

<!-- Ejemplo:
Contexto: Se detectó que la ruta /solicitud no estaba funcionando correctamente.
Cambios realizados:
  - Se corrigió el controlador para manejar los errores.
  - Se añadieron validaciones de formulario con react-hook-form.
Impacto: Ahora la ruta es funcional y cuenta con mejor manejo de errores.
-->

---

## ¿Cómo probarlo?

> Describe los pasos necesarios para validar los cambios. Si afecta a otros módulos o requiere configuración extra, indícalo aquí.

1.
2.
3.

---

## Checklist

### General

- [ ] Se eliminaron todos los `console.log` y comentarios innecesarios.
- [ ] No se incluyen cambios de formato no relacionados con esta PR.
- [ ] El código sigue las convenciones del proyecto (camelCase, ES6+).

### Next.js / React

- [ ] Los componentes están tipados correctamente con TypeScript.
- [ ] Las funciones siguen el patrón ES6: `const functionName = () => {}`.
- [ ] Las variables siguen la nomenclatura _camelCase_.
- [ ] Se usa `useMemo` o `useCallback` cuando la operación no es trivial.
- [ ] No se realizan peticiones a la API con parámetros incompletos o indefinidos.
- [ ] No se usan estilos inline (`style={...}`); se usa Tailwind CSS.
- [ ] Los nuevos componentes/funciones cuentan con tests cuando es posible.

### Estilos

- [ ] Se utilizan las clases de Tailwind del sistema de diseño del proyecto.
- [ ] El diseño es responsive y se verificó en mobile y desktop.

---

## Información adicional

> ¿Hay algo más que el revisor deba saber? Cambios de estructura, migraciones, breaking changes, dependencias nuevas, etc.

<!-- Escribe aquí cualquier detalle relevante -->
