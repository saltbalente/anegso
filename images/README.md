# Imágenes del Proyecto ANEGSO

Este directorio contiene las imágenes utilizadas en el sitio web de ANEGSO.

## Imágenes Externas

Actualmente, el sitio web utiliza imágenes alojadas externamente. Las imágenes principales son:

### Video de Fondo
- **URL**: `https://v1.pinimg.com/videos/mc/720p/d2/b0/1a/d2b01af048f701626c8b4c2a8070474a.mp4`
- **Descripción**: Video de personas ayudando a otros
- **Uso**: Fondo de la sección hero en la página principal

### Imágenes del Equipo y Proyectos
1. **URL**: `https://i.pinimg.com/1200x/65/8e/8f/658e8fe6f6fde5656c959b6e1db2bc47.jpg`
   - **Descripción**: Personas trabajando en un proyecto comunitario
   - **Uso**: Sección de equipo y proyectos

2. **URL**: `https://i.pinimg.com/1200x/dd/f0/fc/ddf0fce55f88ccfe614006102ab1a691.jpg`
   - **Descripción**: Voluntarios ayudando a personas necesitadas
   - **Uso**: Sección de proyectos y testimonios

3. **URL**: `https://i.pinimg.com/1200x/17/13/6b/17136bebb40d0faf881cfb44bb4badc1.jpg`
   - **Descripción**: Grupo de colaboradores en una actividad benéfica
   - **Uso**: Sección "Quiénes Somos" y proyectos

## Imágenes Locales

Si deseas utilizar imágenes locales en lugar de las externas:

1. Coloca tus imágenes en este directorio
2. Actualiza las referencias en los archivos HTML correspondientes
3. Asegúrate de optimizar las imágenes para la web (formato WebP, tamaño adecuado, etc.)

## Estructura Recomendada para Imágenes Locales

```
images/
├── hero/
│   ├── background.jpg
│   └── overlay.png
├── team/
│   ├── member1.jpg
│   ├── member2.jpg
│   └── member3.jpg
├── projects/
│   ├── project1.jpg
│   ├── project2.jpg
│   └── project3.jpg
├── about/
│   ├── history.jpg
│   └── values.jpg
└── logos/
    ├── logo.png
    └── favicon.ico
```

## Optimización de Imágenes

Para garantizar un rendimiento óptimo del sitio web:

1. **Formato**: Utiliza formatos modernos como WebP para imágenes y MP4 para videos
2. **Tamaño**: Optimiza el tamaño de las imágenes sin comprometer demasiado la calidad
3. **Dimensiones**: Utiliza imágenes con las dimensiones adecuadas para cada sección
4. **Carga diferida**: Implementa lazy loading para imágenes que no están en el viewport inicial
5. **Responsive**: Utiliza imágenes responsivas con el atributo `srcset` cuando sea posible

## Derechos de Autor

Asegúrate de tener los derechos necesarios para todas las imágenes que utilices en el sitio web. Si utilizas imágenes de bancos de imágenes, verifica los términos de licencia.

## Actualizaciones

Para actualizar las imágenes:

1. Reemplaza los archivos existentes con las nuevas imágenes
2. Asegúrate de mantener los mismos nombres de archivo o actualiza las referencias en el código
3. Verifica que las nuevas imágenes se vean bien en todos los dispositivos y tamaños de pantalla
4. Comprueba que el rendimiento del sitio web no se vea afectado negativamente