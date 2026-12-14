# 🛍️ Automatización E2E - Liverpool (Analista Calidad Omnicanal)

## 📌 1. Explicación de la Automatización

Este repositorio contiene la solución al ejercicio técnico para la vacante de **Analista Calidad Omnicanal**.

El proyecto consiste en el diseño, implementación y ejecución de **4 casos de prueba automatizados End-to-End (E2E)** sobre el sitio web real de Liverpool ([www.liverpool.com.mx](https://www.liverpool.com.mx/)).

El objetivo es validar funcionalidades representativas del comercio electrónico, como la búsqueda de productos, consulta de información, interacción con el carrito de compras y navegación dentro de la plataforma.

Para garantizar un código organizado, reutilizable y mantenible, la automatización se desarrolla bajo dos pilares fundamentales:

1. **Page Object Model (POM):** Patrón de diseño que encapsula los selectores y las acciones de cada página, separando la lógica de interacción con la interfaz de los escenarios de prueba.
2. **Behavior Driven Development (BDD):** Enfoque implementado mediante Cucumber y Gherkin, que permite describir los escenarios en lenguaje natural y facilita la comunicación entre los equipos técnicos y de negocio.

---

## 🛠️ 2. Stack Tecnológico

| Tecnología | Versión | Propósito |
| :--- | :--- | :--- |
| **Node.js** | v18+ | Entorno de ejecución de JavaScript/TypeScript. |
| **TypeScript** | ^5.6.3 | Lenguaje utilizado para implementar la automatización. |
| **CommonJS** | type: commonjs | Sistema de módulos utilizado en la configuración del proyecto. |
| **Playwright** | ^1.66.0 | Framework para automatización y control del navegador. |
| **Cucumber** | ^13.3.0 | Motor BDD para ejecutar escenarios Gherkin. |
| **Chromium** | Playwright | Navegador utilizado para ejecutar las pruebas. |
| **npm** | Incluido con Node.js | Administración de dependencias y scripts. |

## 🏗️ 3. Arquitectura del Proyecto

El proyecto utiliza una arquitectura organizada por responsabilidades, separando los escenarios de negocio, las interacciones con la interfaz y la implementación de los pasos automatizados.

```text
proyecto-liverpool/
│
├── features/                       # Capa de negocio (Gherkin)
│   ├── busqueda-producto.feature
│   ├── detalle-producto.feature
│   ├── agregar-carrito.feature
│   └── consultar-carrito.feature
│
├── src/
│   │
│   ├── pages/                      # Page Object Model
│   │   ├── HomePage.ts
│   │   ├── SearchPage.ts
│   │   ├── ProductPage.ts
│   │   └── CartPage.ts
│   │
│   ├── step_definitions/           # Implementación BDD
│   │   └── liverpool.steps.ts
│   │
│   └── support/                    # Configuración y hooks
│       └── hooks.ts
│
├── scripts/                        # Scripts auxiliares
│
├── evidencias/                     # Capturas de ejecución
│
├── reports/                        # Reportes de pruebas
│
├── package.json                    # Dependencias y comandos
├── package-lock.json               # Control de dependencias
├── .gitignore                      # Archivos excluidos de Git
└── README.md                       # Documentación
```

**Nota:** La estructura representa la arquitectura objetivo del proyecto. Los archivos de páginas y escenarios se incorporan conforme se implementan y validan los casos de prueba.

## 🧩 4. Buenas Prácticas de Desarrollo

Para mantener una automatización organizada, escalable y fácil de mantener, se consideran las siguientes buenas prácticas:

## 1. Naming (Nomenclatura)

- **Variables y objetos:** Usamos `camelCase` (`homePage`, `searchResultsPage`, `productPage`, `addButton`).
- **Clases:** Usamos `PascalCase` (`HomePage`, `SearchResultsPage`, `ProductPage`).
- **Archivos `.feature`:** Nombres descriptivos en minúsculas (`busqueda.feature`, `filtrado.feature`).
- **Steps:** Los pasos de Gherkin están en español y son descriptivos (`debería ver resultados de búsqueda que contengan...`).

## 2. Reutilización

- El método `homePage.navigate()` se usa en los 4 escenarios.
- El método `homePage.search()` se usa en el escenario de búsqueda y en el de filtrado.
- El POM permite que si cambia un selector, solo se modifique en un archivo, no en todos los steps.

## 3. Manejo de selectores

- Usamos **selectores robustos** como `getByRole`, `getByText` y `getByPlaceholder`, que son menos propensos a romperse que los IDs o clases dinámicas.
- **Fallbacks:** En el filtro y el carrito usamos `try/catch` para intentar primero un selector específico y luego uno genérico, lo que aumenta la tolerancia a cambios en el DOM.
- **Esperas explícitas:** Usamos `waitFor`, `waitForLoadState` y `waitForTimeout` para manejar la naturaleza dinámica de Liverpool.

## 🚀 5. Pasos para la Ejecución (VS Code y GitHub)

A continuación se describen los pasos necesarios para instalar y ejecutar la automatización desde un entorno local.

## Prerrequisitos

- Node.js instalado (v18 o superior).
- npm.
- Visual Studio Code.
- Git.
- Conexión a internet estable.
- Acceso al sitio web de Liverpool.

## 5.1. Clonar el repositorio

Abre una terminal de PowerShell y ejecuta:

```bash
git clone URL_DEL_REPOSITORIO
cd Liverpool-QA-Omnicanal
```

También es posible descargar el repositorio mediante GitHub, utilizando la opción **Code → Download ZIP**.

### 5.2. Abrir el proyecto en VS Code

Ejecuta:

```bash
code .
```

También puedes abrir Visual Studio Code y seleccionar la carpeta del proyecto desde **Archivo → Abrir carpeta**.

### 5.3. Instalar las dependencias

Ejecuta:

```bash
npm install
```

Este comando instala las dependencias definidas en `package.json`.

### 5.4. Instalar Chromium

Playwright necesita instalar el navegador que utilizará durante la automatización.

Ejecuta:

```bash
npx playwright install chromium
```

### 5.5. Ejecutar las pruebas

Para ejecutar los escenarios configurados en Cucumber:

```bash
npm test
```

### 5.6. Para ejecutar pruebas individuales.
```bash
npm run test:busqueda
npm run test:filtrado
npm run test:carrito
npm run test:login
```


La configuración actual utiliza `headless: false`, por lo que Chromium se abrirá y permitirá observar las interacciones automatizadas con Liverpool.


## 📋 6. Casos de Prueba

Se contemplan cuatro escenarios representativos de funcionalidades importantes del comercio electrónico.

### 🧪 Caso 1: Búsqueda de Productos

**ID:** TC-01-BUSQUEDA

**Precondición:** El usuario se encuentra en la página principal de Liverpool.

**Acción:** Introducir el término "audífonos" en la barra de búsqueda y ejecutar la búsqueda.

**Resultado Esperado:** El sistema debe mostrar una página de resultados relacionados con el producto solicitado.

**Validación:** Comprobar que la navegación se realice correctamente y que los resultados correspondan al término buscado.

### 🧪 Caso 2: Consulta de Detalle del Producto

**ID:** TC-02-DETALLE

**Precondición:** El usuario ha realizado una búsqueda y dispone de productos disponibles.

**Acción:** Seleccionar un producto de los resultados.

**Resultado Esperado:** El sistema debe mostrar la información correspondiente al producto seleccionado, incluyendo nombre y precio cuando estén disponibles.

**Validación:** Comprobar que la página de detalle corresponda al producto seleccionado.

### 🧪 Caso 3: Agregar Producto al Carrito

**ID:** TC-03-CARRITO

**Precondición:** El usuario se encuentra en la página de detalle de un producto disponible.

**Acción:** Seleccionar la opción "Agregar a la bolsa".

**Resultado Esperado:** El sistema debe confirmar la incorporación del producto al carrito mediante una actualización visual, notificación o indicador correspondiente.

**Validación:** Comprobar que la operación se complete y que el producto quede registrado en el carrito.

### 🧪 Caso 4: Consultar Carrito de Compras

**ID:** TC-04-CONSULTA-CARRITO

**Precondición:** Existe un producto agregado previamente al carrito.

**Acción:** Acceder al carrito de compras.

**Resultado Esperado:** El sistema debe mostrar el producto agregado y su información correspondiente.

**Validación:** Comprobar que el producto y la cantidad coincidan con los datos de la operación anterior.


## 📊 7. Resultado Esperado vs. Resultado Obtenido

### 🎯 Definition of Done (DoD)

El proyecto deberá cumplir con los siguientes criterios:

- 4 archivos `.feature` con escenarios escritos en Gherkin.
- Implementación automatizada de los cuatro escenarios.
- Aplicación correcta del patrón Page Object Model.
- Ejecución de pruebas mediante Cucumber y Playwright.
- Evidencias de ejecución.
- Reporte de resultados.
- Repositorio público o compartido en GitHub.
- README con instrucciones para instalar y ejecutar el proyecto.

### ✅ Evidencias de Ejecución

[Evidencias de la implementación:](https://drive.google.com/drive/folders/1KEcAqijX5x1dVNJ3sPYnkUgUpDTHN0lA?usp=sharing)

```text
4 scenarios (4 passed)
25 steps (25 passed)

Escenarios exitosos: 4/4 (100%)
Pasos exitosos: 25/25 (100%)
```

**Importante:** Este resultado es ilustrativo. Los resultados definitivos deberán corresponder a una ejecución real y comprobable del proyecto.

Las capturas de pantalla se almacenan en la carpeta `evidencias/` y permiten documentar tanto las ejecuciones exitosas como los errores detectados.


## ⚠️ 8. Notas Técnicas de Estabilidad (Troubleshooting)

Liverpool es una plataforma de comercio electrónico real que utiliza diferentes componentes dinámicos, scripts externos y mecanismos de seguridad.

Por esta razón, durante el desarrollo se consideran las siguientes estrategias:

**1. Selectores robustos**

Se priorizan selectores basados en roles accesibles, etiquetas y atributos estables, evitando depender de identificadores dinámicos que puedan cambiar entre ejecuciones.

**2. Manejo de tiempos de espera**

Se configuran tiempos de espera adecuados para permitir la carga de componentes y la respuesta de los elementos de la página.

**3. Page Object Model**

Las acciones y selectores se mantienen centralizados en sus respectivas clases, evitando duplicar código en las definiciones de pasos.

**4. Manejo de errores**

Se utilizan validaciones mediante `assert` para comprobar los resultados esperados y detectar comportamientos inesperados.

**5. Evidencias de fallos**

Cuando un escenario falla, se genera una captura de pantalla para facilitar el diagnóstico del problema.

**6. Validación de interacciones reales**

No se considera exitosa una operación únicamente porque Playwright haya realizado un clic. Se requiere comprobar el resultado esperado en la interfaz.


## 👨‍💻 9. Autor

**Diego Giovanni Colchado Lira**

Proyecto desarrollado como parte del proceso de selección para la vacante de **Analista Calidad Omnicanal**.

**Objetivo profesional:** Demostrar conocimientos en diseño de casos de prueba, automatización E2E, BDD, Gherkin, Playwright y buenas prácticas de desarrollo de software.

**Liverpool QA Automation | Playwright + Cucumber + Typescript + POM**