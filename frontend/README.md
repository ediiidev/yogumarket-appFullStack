# YoguMarket – Frontend

## Descripción

Frontend de YoguMarket, una plataforma web para la gestión de pedidos y comercialización de productos de yogur.

La aplicación está desarrollada como una SPA (Single Page Application) y está diseñada para comunicarse con el backend de YoguMarket mediante una API REST.

## Tecnologías

- React 19
- TypeScript
- Vite
- ESLint
- CSS

## Requisitos

- Node.js
- npm
- Backend de YoguMarket (para las funcionalidades que requieran comunicación con la API).

## Instalación

Desde la raíz del repositorio:

```bash
cd frontend
npm install
```

## Desarrollo

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Por defecto, Vite utiliza:

`http://localhost:5173`

## Validaciones

Ejecutar ESLint:

```bash
npm run lint
```

Comprobar tipos de TypeScript y generar la compilación:

```bash
npm run build
```

Previsualizar la compilación:

```bash
npm run preview
```

## Estructura inicial

```text
frontend/
├── public/
├── src/
│   ├── assets/
│   ├── App.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Estado del desarrollo

Proyecto en etapa inicial de configuración del frontend.

Las funcionalidades y la integración con el backend se incorporarán progresivamente.
