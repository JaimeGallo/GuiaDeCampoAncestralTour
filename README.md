# 🏔️ Guía al Campo Ancestral Tour

Una plataforma web moderna para descubrir los pueblos ancestrales de Colombia a través de experiencias auténticas que conectan tradición, naturaleza y cultura.

## 🌟 Características

### ✨ Diseño Moderno

- **Landing page responsive** con diseño inspirado en la naturaleza colombiana
- **Header sticky** con navegación suave a secciones
- **Hero section** con imagen de fondo optimizada
- **Animaciones fluidas** con Framer Motion

### 🏘️ Pueblos Incluidos

- **La Unión** - Tradición y naturaleza
- **San Rafael** - Aventura y paisajes
- **Guatapé** - Color y cultura
- **El Carmen de Viboral** - Artesanías y cerámica
- **Marinilla** - Historia y tradición
- **Guarne** - Naturaleza y paz

### 🛍️ Marketplace Integrado

- **Carrito de compras** con Context API
- **Productos locales** y artesanías
- **Sistema de reservas** para experiencias
- **Modal de carrito** con animaciones

### 📱 Tecnologías

#### Frontend

- **React 18** - Biblioteca de UI moderna
- **Vite** - Build tool rápido y eficiente
- **Tailwind CSS** - Framework de estilos utilitarios
- **Framer Motion** - Animaciones y transiciones
- **React Router DOM** - Navegación SPA
- **React Hook Form** - Manejo de formularios
- **Lucide React** - Iconografía moderna

#### Características Técnicas

- **PWA Ready** - Aplicación web progresiva
- **SEO Optimizado** - Meta tags y OpenGraph
- **Responsive Design** - Mobile-first approach
- **Performance** - Lazy loading y optimizaciones
- **Accesibilidad** - WCAG 2.1 AA compliant

## 🚀 Instalación

### Prerrequisitos

- Node.js 18+
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**

```bash
git clone https://github.com/JaimeGallo/GuiaalCampoAncestralTour.git
cd GuiaalCampoAncestralTour
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Ejecutar en desarrollo**

```bash
npm run dev
```

4. **Abrir en el navegador**

```
http://localhost:5173
```

## 📦 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linter de código
```

## 🎨 Paleta de Colores

### Colores Principales

- **Primary**: Verde terroso (#2D5A27) - Naturaleza y montañas
- **Secondary**: Naranja cálido (#F4A261) - Sol y tierra
- **Accent**: Rojo terroso (#E76F51) - Pasión y tradición
- **Neutral**: Grises suaves para texto y fondos

### Tipografía

- **Sans**: Inter - Texto general
- **Serif**: Playfair Display - Títulos y acentos

## 📱 Responsive Design

### Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Características

- **Mobile-first** approach
- **Hamburger menu** en móviles
- **Grid adaptativo** para contenido
- **Imágenes responsivas** con lazy loading

## 🏗️ Estructura del Proyecto

```
src/
├── components/
│   ├── common/          # Componentes reutilizables
│   ├── layout/          # Header, Footer
│   └── sections/        # Secciones de la landing
├── context/             # Context API (Carrito)
├── data/                # Datos estáticos
├── pages/               # Páginas principales
└── assets/              # Imágenes y recursos
```

## 🌐 Secciones de la Landing

1. **Hero** - Presentación principal con CTA
2. **Experiencias** - "Descubre la diferencia de una experiencia auténtica"
3. **Pueblos** - Grid de pueblos ancestrales
4. **Testimonios** - Reseñas de visitantes
5. **Planifica tu viaje** - Wizard de planificación
6. **Blog** - Artículos y noticias
7. **Contacto** - Formulario y información

## 🛒 Funcionalidades del Marketplace

- **Carrito global** con Context API
- **Productos por categoría** (artesanías, experiencias, alojamiento)
- **Sistema de wishlist** con favoritos
- **Modal de carrito** con animaciones
- **Cálculo de totales** automático

## 🚀 Deployment

### Vercel (Recomendado)

```bash
npm run build
# Subir carpeta dist/ a Vercel
```

### Netlify

```bash
npm run build
# Subir carpeta dist/ a Netlify
```

### GitHub Pages

```bash
npm run build
# Configurar GitHub Actions para deploy automático
```

## 🤝 Contribución

1. Fork el proyecto
2. Crear feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push al branch (`git push origin feature/AmazingFeature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Contacto

**Jaime Gallo** - [@JaimeGallo](https://github.com/JaimeGallo)

**Proyecto**: [Guía al Campo Ancestral Tour](https://github.com/JaimeGallo/GuiaalCampoAncestralTour)

---

⭐ **¡Dale una estrella si te gusta el proyecto!** ⭐
