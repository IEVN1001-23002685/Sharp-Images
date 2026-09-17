# Sharp-Images

> Script en Node.js para redimensionar imágenes en lote y convertirlas al formato WebP usando la librería Sharp.

[![GitHub issues](https://img.shields.io/github/issues/saul-greyna/Sharp-Images?style=flat-square)](https://github.com/saul-greyna/Sharp-Images/issues)
[![GitHub stars](https://img.shields.io/github/stars/saul-greyna/Sharp-Images?style=flat-square)](https://github.com/saul-greyna/Sharp-Images/stargazers)
[![GitHub license](https://img.shields.io/github/license/saul-greyna/Sharp-Images?style=flat-square)](https://github.com/saul-greyna/Sharp-Images/blob/main/LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?logo=node.js)](https://nodejs.org/)
[![Sharp](https://img.shields.io/badge/Sharp-0.34.5-000000)](https://sharp.pixelplumbing.com/)

---

## Tabla de contenidos

- [Acerca del proyecto](#acerca-del-proyecto)
- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Detalles técnicos](#detalles-técnicos)
- [Personalización](#personalización)
- [Contribución](#contribución)
- [Licencia](#licencia)

---

## Acerca del proyecto

**Sharp-Images** es un script sencillo y eficiente para procesar imágenes en lote. Lee todas las imágenes de una carpeta `images/`, las redimensiona a dimensiones fijas, las convierte a formato WebP y las guarda en una carpeta `webp/` con nombres normalizados.

### Ejemplo

| Entrada | Salida |
|---------|--------|
| `Juan Pérez.jpg` | `juan-perez.webp` |
| `ColSimb 250 Mg.jpeg` | `colsimb-250-mg.webp` |

---

## Características

- **Conversión masiva** — Procesa todas las imágenes de la carpeta `images/`
- **Redimensionamiento fijo** — 400×600 píxeles (recorte centrado)
- **Formato WebP** — Calidad 100 (lossless)
- **Normalización de nombres** — Elimina acentos, puntos, convierte a minúsculas y reemplaza espacios por guiones
- **Creación automática** — La carpeta `webp/` se crea si no existe

---

## Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | ≥ 20.9 | Runtime |
| Sharp | ^0.34.5 | Procesamiento de imágenes nativo de alto rendimiento |

---

## Estructura del proyecto

```
Sharp-Images/
├── README.md
├── package.json
├── index.js                # Script principal (35 líneas)
├── images/                 # [Creada manualmente] Imágenes de entrada (gitignored)
│   ├── acciogen-5-ml.jpeg
│   ├── chrisale-5-mg.jpeg
│   ├── colsimb-250-mg.jpeg
│   ├── ps-fosfosoda-5-ml.jpeg
│   └── unival-5-ml.jpeg
└── webp/                   # [Auto-creada] Imágenes de salida (gitignored)
    ├── acciogen-5-ml.webp
    ├── chrisale-5-mg.webp
    ├── colsimb-250-mg.webp
    ├── ps-fosfosoda-5-ml.webp
    └── unival-5-ml.webp
```

> **Nota:** Las carpetas `images/` y `webp/` están en `.gitignore`. Debes crear `images/` manualmente y colocar tus imágenes antes de ejecutar.

---

## Requisitos previos

- Node.js ≥ 20.9
- npm

---

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/saul-greyna/Sharp-Images.git
cd Sharp-Images

# Instalar dependencias
npm install
```

---

## Uso

```bash
# Crear carpeta de entrada y agregar imágenes
mkdir images
# Copiar imágenes a images/

# Ejecutar el script
node index.js

# O usando npm
npm test
```

### Salida en consola

```
Convertida: webp/juan-perez.webp
Convertida: webp/maria-lopez.webp
...
```

---

## Detalles técnicos

El script utiliza la siguiente configuración de Sharp:

```js
await sharp(inputPath)
    .resize(400, 600, { position: 'center' })
    .webp({ quality: 100 })
    .toFile(outputPath);
```

| Parámetro | Valor | Descripción |
|-----------|-------|-------------|
| Ancho | 400 px | Dimensiones fijas de salida |
| Alto | 600 px | Dimensiones fijas de salida |
| Posición | `center` | Recorte centrado (comportamiento `cover`) |
| Formato | WebP | Formato moderno optimizado para web |
| Calidad | 100 | Sin pérdida de calidad |

### Normalización de nombres

1. Elimina acentos y diacríticos (`á` → `a`, `ñ` → `n`)
2. Elimina puntos (`.`)
3. Convierte a minúsculas
4. Reemplaza espacios por guiones (`-`)
5. Agrega prefijo `perfil-`

---

## Personalización

Edita `index.js` para ajustar el comportamiento:

| Cambiar | Variable |
|---------|----------|
| Carpeta de entrada | `inputDir` (por defecto `./images`) |
| Carpeta de salida | `outputDir` (por defecto `./webp`) |
| Dimensiones | Parámetros de `.resize(400, 600, ...)` |
| Calidad WebP | Parámetro `quality` en `.webp({})` |
| Prefijo del nombre | Cadena `perfil-` en `outputPath` |

---

## Contribución

Las contribuciones son bienvenidas. Para cambios grandes, por favor abre un issue primero.

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit de tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## Licencia

`UNLICENSED` — Uso privado, según `package.json`.

---

**Desarrollado por [Saul Greyna](https://github.com/saul-greyna)**
