# ANEGSO - Colectivo Empresarial

## Descripción

ANEGSO es un colectivo empresarial dedicado a realizar diferentes actividades en pro de ayudar a las personas. Realizamos ayudas a personas en situación de calle, niños con pobreza en fechas especiales como diciembre para que reciban juguetes, entre otras actividades.

## Estructura del Proyecto

```
colectivo-anegso/
├── index.html              # Página de inicio
├── quienes-somos.html      # Página "Quiénes Somos"
├── mision-vision-valores.html  # Página "Misión, Visión y Valores"
├── proyectos.html          # Página "Proyectos"
├── css/
│   └── style.css           # Hoja de estilos principal
├── js/
│   └── main.js             # Archivo JavaScript principal
├── images/
│   └── README.md           # Documentación de imágenes
└── README.md               # Este archivo
```

## Características

- Diseño ultramoderno, limpio y organizado
- Totalmente responsivo para todos los dispositivos
- Animaciones suaves y transiciones elegantes
- Video de fondo en la página principal
- Formularios de contacto y suscripción
- Galería de proyectos con filtros
- Testimonios interactivos
- Contador de estadísticas animado
- Navegación intuitiva
- Optimizado para SEO
- Accesibilidad mejorada

## Tecnologías Utilizadas

- HTML5
- CSS3 con animaciones y transiciones
- JavaScript vanilla
- Font Awesome para iconos
- Google Fonts (Montserrat)

## Configuración del Proyecto

1. Clona este repositorio:
   ```
   git clone https://github.com/tu-usuario/colectivo-anegso.git
   cd colectivo-anegso
   ```

2. Abre el archivo `index.html` en tu navegador preferido.

3. Alternativamente, puedes usar un servidor local para una mejor experiencia:
   ```
   # Si tienes Python instalado:
   python -m http.server 8000
   
   # Si tienes Node.js instalado:
   npx serve
   
   # Si tienes PHP instalado:
   php -S localhost:8000
   ```

4. Abre tu navegador y visita `http://localhost:8000`

## Personalización

### Cambiar el Video de Fondo

Para cambiar el video de fondo en la página principal, edita el archivo `index.html` y busca la siguiente línea:

```html
<source src="https://v1.pinimg.com/videos/mc/720p/d2/b0/1a/d2b01af048f701626c8b4c2a8070474a.mp4" type="video/mp4">
```

Reemplaza la URL con la de tu nuevo video.

### Cambiar las Imágenes

Las imágenes utilizadas en el sitio web están referenciadas directamente desde URLs externas. Para usar tus propias imágenes:

1. Coloca tus imágenes en la carpeta `images/`
2. Actualiza las referencias en los archivos HTML correspondientes

### Modificar Colores y Estilos

Para personalizar los colores y estilos del sitio web, edita el archivo `css/style.css`:

- **Color primario**: Busca y modifica la variable `--primary-color`
- **Color secundario**: Busca y modifica la variable `--secondary-color`
- **Color de acento**: Busca y modifica la variable `--accent-color`
- **Tipografía**: Modifica las importaciones de Google Fonts y las familias de fuentes

### Actualizar Contenido

Para actualizar el contenido del sitio web:

1. **Texto**: Edita directamente en los archivos HTML correspondientes
2. **Proyectos**: Modifica la sección de proyectos en `proyectos.html`
3. **Equipo**: Actualiza la información del equipo en `quienes-somos.html`
4. **Misión, Visión y Valores**: Edita el contenido en `mision-vision-valores.html`

## Funcionalidades JavaScript

El archivo `js/main.js` incluye las siguientes funcionalidades:

- Menú de navegación móvil
- Efectos de scroll en la barra de navegación
- Slider de testimonios
- Animaciones al hacer scroll
- Contador de estadísticas animado
- Efecto parallax en la sección hero
- Validación de formularios
- Filtros de proyectos
- Botón "Volver arriba"
- Funcionalidad de compartir
- Mejoras de accesibilidad

## Optimización para Motores de Búsqueda (SEO)

El sitio web está optimizado para SEO con:

- Meta etiquetas descriptivas
- Etiquetas de encabezado semánticas (h1, h2, h3, etc.)
- Texto alternativo para imágenes
- URLs amigables
- Estructura de datos semánticos
- Diseño responsivo
- Tiempos de carga optimizados

## Accesibilidad

El sitio web cumple con las pautas de accesibilidad WCAG:

- Navegación por teclado
- Contraste de color adecuado
- Etiquetas ARIA
- Enlaces para saltar al contenido principal
- Estructura semántica

## Navegación

El sitio web consta de las siguientes páginas:

1. **Inicio** (`index.html`): Presentación general de ANEGSO con video de fondo
2. **Quiénes Somos** (`quienes-somos.html`): Historia, equipo y valores de la organización
3. **Misión, Visión y Valores** (`mision-vision-valores.html`): Principios y objetivos de ANEGSO
4. **Proyectos** (`proyectos.html`): Proyectos actuales y pasados de la organización

## Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## Contacto

Para cualquier pregunta o sugerencia, puedes contactarnos a través de:

- Correo electrónico: info@anegso.org
- Teléfono: +34 123 456 789
- Dirección: Calle Ejemplo 123, 28080 Madrid, España

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir a este proyecto, por favor:

1. Haz un fork del repositorio
2. Crea una nueva rama (`git checkout -b feature/nueva-funcionalidad`)
3. Realiza tus cambios
4. Haz commit de tus cambios (`git commit -am 'Añadir nueva funcionalidad'`)
5. Haz push a la rama (`git push origin feature/nueva-funcionalidad`)
6. Crea un Pull Request

## Agradecimientos

Agradecemos a todas las personas que hacen posible el trabajo de ANEGSO y a aquellos que colaboran con nuestras causas.

---

© 2023 ANEGSO - Colectivo Empresarial. Todos los derechos reservados.