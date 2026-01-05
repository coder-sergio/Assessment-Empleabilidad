
---

# Rick and Morty App – Refactorizada (Next.js + TypeScript)

## Descripción del Proyecto

Este proyecto es una aplicación **Next.js** que consume la API pública de Rick and Morty.
El objetivo principal de la refactorización fue mejorar la **calidad del código, la arquitectura, la seguridad de tipos y la mantenibilidad**, siguiendo buenas practicas modernas con TypeScript.

---

## Objetivos

* Mejorar la arquitectura general del proyecto
* Eliminar errores de ejecución y tipado
* Aplicar tipado estricto con TypeScript
* Centralizar el consumo de la API
* Eliminar lógica duplicada
* Mejorar legibilidad y escalabilidad
* Añadir documentación adecuada

---

## Stack Tecnológico

* **Next.js**
* **React**
* **TypeScript**
* **Fetch API**
* **Rick and Morty API**

---

## Mejoras Clave

### 1. Integracion Completa de TypeScript

* Eliminado todo uso innecesario de `any`
* Interfaces centralizadas en `src/types/index.ts`
* Props de componentes, estados y retornos tipados
* Cero errores de compilación en TypeScript

### 2. Capa de API Centralizada

* Logica de API ubicada en `src/services/api.ts`
* Manejo correcto de errores con tipos personalizados
* Validación de respuestas vacías o inválidas
* Separación clara entre lógica de datos y UI

### 3. Arquitectura de Componentes Mejorada

* Componentes reutilizables y bien definidos
* Props completamente tipadas
* Separación clara de responsabilidades
* Mejor mantenibilidad y legibilidad

### 4. Manejo de Estados y Errores

* Estados de carga, error y éxito definidos explícitamente
* Mensajes de error claros para el usuario
* Uso seguro de async/await con bloques try-catch

### 5. Limpieza de Código

* Eliminación de lógica duplicada
* Extracción de helpers y utilidades
* Eliminación de carpetas y archivos inválidos o sin uso

---

## Estructura del Proyecto

```
Rick and Morty App
├── src/types
│   └── index.ts          # Interfaces TypeScript
│
├── src/services
│   └── api.ts            # Lógica centralizada de la API
│
├── src/components
│   └── Componentes UI reutilizables
│
├── src/utils
│   └── helpers.ts        # Funciones utilitarias
│
├── src/app
│   ├── page.tsx          # Página principal
│   └── dashboard
│       └── page.tsx     # Página de dashboard
│
├── REFACTORING.md
├── BEST_PRACTICES.md
└── EXAMPLES.ts
```

---

## Problemas Solucionados

| Problema               | Solución                             |
| ---------------------- | ------------------------------------ |
| Uso de `any`           | Reemplazado por interfaces estrictas |
| Fetch disperso         | Servicio de API centralizado         |
| Sin manejo de errores  | Uso correcto de try-catch            |
| Props sin tipado       | Componentes totalmente tipados       |
| Lógica duplicada       | Funciones utilitarias compartidas    |
| Falta de documentación | Documentación técnica añadida        |

---

## Cómo Ejecutar el Proyecto

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

Abrir en el navegador:
`http://localhost:3001`

### Verificación de Tipos

```bash
npx tsc --noEmit
```

### Build para Producción

```bash
npm run build
npm start
```

---
## Ruta Dashboard

```bash
http://localhost:3001/dashboard
```

---
## Documentación Incluida

* **REFACTORING.md** – Detalle de todos los cambios realizados
* **EXAMPLES.ts** – Ejemplos de uso de la API

---

## Mejoras Futuras

* Paginacion

* Filtros avanzados

* Pagina de detalle de personaje

* Modo oscuro

* Internacionalización (i18n)

---
