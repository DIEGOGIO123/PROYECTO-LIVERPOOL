# 🛍️ Automatización de Pruebas - Liverpool (Analista Calidad Omnicanal)

Este repositorio contiene la solución al ejercicio técnico para la vacante de **Analista Calidad Omnicanal**. El proyecto implementa una suite de pruebas automatizadas End-to-End (E2E) sobre el sitio web de Liverpool, aplicando el patrón de diseño **Page Object Model (POM)** y el enfoque **Behavior Driven Development (BDD)** mediante **Cucumber** y **Gherkin**.

---

## 🛠️ Stack Tecnológico

| Herramienta | Versión | Propósito |
| :--- | :--- | :--- |
| **Playwright** | `^1.66.0` | Framework de automatización (Frontend). |
| **Cucumber** | `^13.3.0` | Motor de BDD para la ejecución de escenarios en Gherkin. |
| **TypeScript** | `^5.6.3` | Lenguaje de programación (tipado fuerte). |
| **Node.js** | `v18+` | Entorno de ejecución. |
| **ts-node** | `^10.9.2` | Ejecución directa de TypeScript sin compilación previa. |

---

## 📁 Arquitectura del Proyecto

El proyecto está diseñado bajo una arquitectura limpia y escalable, separando la lógica de negocio (BDD) de la interacción con la interfaz (POM).

proyecto-liverpool/
├── features/                  # Archivos Gherkin (Definición de escenarios)
│   ├── busqueda.feature
│   ├── carrito.feature
│   ├── filtrado.feature
│   └── login.feature
├── src/
│   ├── pages/                 # Page Object Model (Interacción con la UI)
│   │   ├── HomePage.ts
│   │   ├── ProductPage.ts
│   │   └── SearchResultsPage.ts
│   └── steps/                 # Step Definitions (Conexión Gherkin <-> POM)
│       └── steps.ts
├── package.json               # Dependencias y scripts de ejecución
├── tsconfig.json              # Configuración del compilador de TypeScript
└── README.md                  # Documentación del proyecto