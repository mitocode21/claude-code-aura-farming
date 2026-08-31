# Aura Session

Una simulación interactiva de terminal estilo Claude Code con animaciones ASCII y contador de "aura". Una página web completamente offline que recrea la experiencia visual de una sesión de Claude.

## Características

- 🎨 Diseño elegante con tema oscuro tipo Terminal.app
- ✨ Animaciones ASCII suaves (Mewing, Shushing, Six-seven-ing)
- ⏱️ Contador de tiempo transcurrido y aura acumulada
- 🖥️ Botón de pantalla completa funcional
- 📱 Totalmente responsive (móviles y escritorio)
- 🚀 Sin dependencias externas
- 💻 Funciona completamente offline

## Estructura del Proyecto

```
aura-session/
├── index.html           # Archivo HTML principal
├── css/
│   └── style.css        # Estilos CSS
├── js/
│   └── script.js        # Lógica JavaScript
└── README.md            # Este archivo
```

## Uso

### Opción 1: Abrir localmente
1. Descarga o clona este repositorio
2. Abre el archivo `index.html` en tu navegador favorito
3. ¡Disfruta la animación!

### Opción 2: Usar con un servidor local
```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con Live Server (VS Code)
# Abre en VS Code y usa la extensión Live Server
```

Luego accede a `http://localhost:8000`

## Controles

- **Botón de pantalla completa**: Haz clic en el ícono en la esquina superior derecha
- **Tecla ESC**: Interrumpe la animación
- **Ver animación**: Se reproduce automáticamente al cargar la página

## Características Principales

### Animaciones
- **Mewing**: Movimiento de mandíbula (4 frames)
- **Shushing**: Silbido (1 frame, repetido 3 veces)
- **Six-seven-ing**: Conteo con manos (2 frames, repetidos 4 veces)

### Contador
- Tiempo transcurrido en segundos
- Acumulador de "aura" que aumenta con cada frame
- Estado actual de la animación

### Interfaz
- Barra de título con puntos de control (rojo, amarillo, verde)
- Información de sesión y directorio
- Caja de entrada simulada
- Indicadores de estado

## Personalización

### Cambiar colores
Edita las variables CSS en `css/style.css`:
```css
:root {
  --accent: #d97757;        /* Color principal */
  --text: #e7e5e0;          /* Texto principal */
  --bg-term: #0b0b0c;       /* Fondo terminal */
  /* ... más variables */
}
```

### Modificar animaciones
Edita `js/script.js` para cambiar:
- `mewingFrames`: Frames de mewing
- `shhFrames`: Frames de shushing
- `sixSevenFrames`: Frames de six-seven
- `intervalMs`: Velocidad de animación (en milisegundos)

## Compatibilidad

- ✅ Chrome/Edge (últimas versiones)
- ✅ Firefox (últimas versiones)
- ✅ Safari (últimas versiones)
- ✅ Navegadores móviles modernos

## Licencia

Este proyecto es de código abierto. Siéntete libre de usar, modificar y distribuir según lo necesites.

## Créditos

Inspirado en Claude Code y la experiencia visual de las sesiones de Claude.

---

**¡Disfruta tu sesión de aura!** ✨
