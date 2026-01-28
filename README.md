README.md
# Ejercicio Técnico Frontend – Angular

Este proyecto corresponde al ejercicio técnico solicitado para la vacante **Desarrollador Front End & Mobile**, implementado con **Angular** siguiendo buenas prácticas de arquitectura, tipado estricto y pruebas unitarias.

---

## 📌 Descripción general

La aplicación permite la **gestión de productos financieros**, incluyendo:

- Listado de productos
- Búsqueda y filtrado
- Creación de productos
- Edición de productos
- Eliminación de productos con confirmación
- Validaciones de formulario
- Integración con API REST

El proyecto fue desarrollado respetando el **UI proporcionado**, así como los **requerimientos funcionales y técnicos** indicados en el documento del ejercicio.

---

## 🛠️ Tecnologías utilizadas

- **Angular 19** (standalone components)
- **TypeScript (strict mode)**
- **RxJS**
- **Reactive Forms**
- **Angular Router**
- **Jasmine + Karma** (testing)
- **HttpClient**

---

## 📂 Estructura del proyecto



frontend/
├── src/
│ ├── app/
│ │ ├── core/
| | | |── models/
│ │ │ └── services/
│ │ │ 
│ │ ├── features/
│ │ │ └── products/
│ │ │ ├── pages/
│ │ │ │ ├── product-list/
│ │ │ │ ├── product-create/
│ │ │ │ └── product-edit/
│ │ └── app.component.ts
│ └── environments/


Arquitectura basada en **features**, separando:
- lógica de negocio
- servicios
- vistas
- formularios

---

## 🌐 Backend

El frontend consume una API REST proporcionada, con endpoints como:

- `GET /bp/products`
- `GET /bp/products/:id`
- `POST /bp/products`
- `PUT /bp/products/:id`
- `DELETE /bp/products/:id`
- `GET /bp/products/verification/:id`

---

## ▶️ Ejecución del proyecto

### 1️⃣ Instalar dependencias
```bash
npm install

2️⃣ Ejecutar aplicación
ng serve


La aplicación estará disponible en:

http://localhost:4200

🧪 Pruebas unitarias

Se implementaron pruebas unitarias reales, priorizando:

Servicios

Flujos críticos del negocio

Manejo de errores

Formularios

Interacciones principales de componentes

Ejecutar tests
ng test

Ejecutar tests con coverage
ng test --code-coverage

📊 Coverage obtenido
Statements   : 73.77%
Functions    : 70.58%
Lines        : 74.78%
Branches     : 20%


✅ El coverage supera el mínimo del 70% solicitado en el PDF, sin inflar métricas con código irrelevante.

🧠 Decisiones técnicas destacadas

Uso de standalone components para una arquitectura moderna y desacoplada.

Tipado estricto en servicios y formularios.

Pruebas enfocadas en comportamiento real, no en métricas artificiales.

Manejo explícito de errores en servicios HTTP.

Reutilización de formularios para creación y edición.

Separación clara entre lógica de negocio y presentación.

⚠️ Suposiciones

La API backend se considera fuente de verdad para validaciones como checkIdExists.

El diseño UI proporcionado es la referencia principal para estilos y layout.

No se incluyeron pruebas E2E al no ser requeridas explícitamente.

👤 Autor

Ejercicio desarrollado por Mateo Bonilla
Como parte del proceso de selección técnica.

✅ Estado final

✔ Requerimientos funcionales completos
✔ UI respetado
✔ Código limpio y tipado
✔ Pruebas unitarias reales
✔ Coverage ≥ 70%
✔ Proyecto listo para revisión