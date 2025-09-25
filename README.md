# Frontend Test 

Este proyecto es una aplicación frontend desarrollada en **React 19 + TypeScript**, con **Vite** como bundler, **TailwindCSS** para estilos y **Recharts** para visualizaciones.  
Simula un sistema de autenticación y un dashboard con datos jerárquicos **Servicio → País → Cliente** mostrando métricas de negocio.

---

## 🚀 Instrucciones para correr el proyecto desde cero

1. **Clonar el repositorio**  
   ```bash
   git clone git@github.com:ohperezv06/frontend-react-test-iku.git
   cd frontend-app
   ```

2. **Instalar dependencias**  
   ```bash
   npm install
   ```

3. **Levantar el servidor de desarrollo**  
   ```bash
   npm run dev
   ```
   La aplicación estará disponible en: [http://localhost:5173](http://localhost:5173)

4. **Build de producción**  
   ```bash
   npm run build
   npm run preview
   ```

---

## 📦 Librerías externas utilizadas

- [**React 19**](https://react.dev/) – Biblioteca principal para construir interfaces.  
- [**React Router DOM 6**](https://reactrouter.com/) – Manejo de rutas y protección de vistas.  
- [**Recharts 3**](https://recharts.org/) – Visualización de datos con gráficos responsivos.  
- [**TailwindCSS 3/4**](https://tailwindcss.com/) – Framework de utilidades CSS.  
- [**clsx**](https://github.com/lukeed/clsx) – Construcción condicional de clases CSS.  

---

## 📂 Estructura del proyecto

```
src/
├── components/          # Componentes UI reutilizables
│   ├── Header.tsx
│   ├── ServicesList.tsx
│   ├── ServiceChart.tsx
│   └── RequireAuth.tsx
├── context/             # Contextos globales
│   └── AuthContext.tsx
├── hooks/               # Custom hooks
│   └── useAuth.ts
├── pages/               # Vistas principales
│   ├── LoginPage.tsx
│   └── DashboardPage.tsx
├── services/            # Datos simulados / API mocks
│   ├── auth.mock.ts
│   └── hierarchy.mock.ts
├── types/               # Tipados globales (interfaces, DTOs)
├── App.tsx              # Definición de rutas principales
├── main.tsx             # Punto de entrada de la aplicación
└── index.css            # Estilos globales + Tailwind base
```

---

## ⚙️ Requisitos adicionales

- **Node.js >= 20**  
  (probado en Node 20.x y npm 10.x)  
- **Variables de entorno**: no se requieren en esta versión (la app trabaja con mocks).  
  > Si se conectara a un backend real, se agregaría `.env` con variables como `VITE_API_URL`.  

---

## ✨ Funcionalidades principales

- Login simulado con validación de credenciales.  
- Persistencia de sesión con `localStorage`.  
- Rutas protegidas con `RequireAuth`.  
- Dashboard jerárquico **Servicio → País → Cliente**.  
- Gráficas dinámicas de **revenue** y **proyectos activos**.  
- Estilos corporativos Ikusi (paleta de colores personalizada en `tailwind.config.js`).  

---

## 🧑‍💻 Scripts disponibles

- `npm run dev` → Inicia servidor de desarrollo.  
- `npm run build` → Compila el proyecto para producción en `/dist`.  
- `npm run preview` → Sirve la build de producción localmente.  
- `npm run lint` → Corre ESLint sobre el código fuente.  

---

## 📖 Notas

- La app está preparada para reemplazar fácilmente los **mocks** (`services/*.mock.ts`) por una API real.  
- La arquitectura y separación de responsabilidades permiten escalar el proyecto a futuro (más módulos, estado global más complejo, etc.).  
