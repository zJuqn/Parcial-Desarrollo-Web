# Presentación Materias - Aplicación Web

Aplicación web interactiva desarrollada con React 18, Vite y React Router v6. Presenta una plataforma de presentación de materias y favoritos de un estudiante.

## Estructura del Proyecto

```
src/
├── components/
│   ├── Navbar.jsx
│   └── Navbar.css
├── pages/
│   ├── Presentacion.jsx
│   ├── Presentacion.css
│   ├── Materias.jsx
│   ├── Materias.css
│   ├── Favoritos.jsx
│   └── Favoritos.css
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar servidor de desarrollo:
```bash
npm run dev
```

3. Compilar para producción:
```bash
npm run build
```

## Tecnologías Utilizadas

- **React 18.2.0** - Librería de interfaz de usuario
- **Vite** - Herramienta de compilación y bundler
- **React Router v6** - Enrutamiento en la aplicación
- **CSS3** - Estilos y animaciones

## Características

- ✅ Enrutamiento dinámico con React Router
- ✅ Diseño responsivo adaptable
- ✅ Componentes reutilizables
- ✅ Navegación fluida entre secciones
- ✅ Animaciones y transiciones suaves
- ✅ SVG interactivos
- ✅ Estado local con useState

## Páginas

### Presentacion
Página de inicio con presentación del estudiante, avatar animado y compromisos.

### Materias
Sección interactiva con navegación lateral para explorar diferentes materias.

### Favoritos
Página que muestra la materia favorita y temas de interés a aprender.

## Desarrollo

El proyecto está completamente modularizado:
- Cada página tiene su propio componente y archivo CSS
- Componentes reutilizables en la carpeta `components/`
- Variables CSS globales para mantener consistencia
- Diseño mobile-first con media queries responsive
