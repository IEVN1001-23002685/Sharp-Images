# Sharp-Images

Script en Node.js para redimensionar imágenes en lote y convertirlas al formato WebP usando la librería [sharp](https://sharp.pixelplumbing.com/).

## ¿Como funciona?

El script (`index.js`) recorre todas las imágenes de una carpeta `images/`, las redimensiona a px (centradas) y las guarda como `.webp` con calidad de 0 a 100 dentro de una carpeta `webp/`.

Además, al generar el nombre de salida el script:
- Quita acentos y diacríticos (normaliza el texto).
- Elimina puntos (`.`).
- Convierte el texto a minúsculas.
- Reemplaza espacios por guiones (`-`).

Por ejemplo, un archivo de entrada llamado `Juan Pérez.jpg` se convierte en `perfil-juan-perez.webp`.

## Requisitos

- Node.js instalado (versión compatible con `sharp@0.34.5`, se recomienda Node 20.9+ o superior).
- npm.

## Estructura del proyecto

```
Sharp-Images/
├── .gitignore
├── index.js          # Script principal
├── package.json       # Dependencias y metadata
├── package-lock.json
├── images/             # (debes crearla) carpeta con las imágenes de entrada
└── webp/               # se genera automáticamente con las imágenes convertidas
```

> Nota: las carpetas `images/` y `webp/` están en `.gitignore`, por lo que no vienen incluidas en el repositorio. Debes crear la carpeta `images/` manualmente y colocar ahí tus imágenes antes de ejecutar el script. La carpeta `webp/` se crea sola si no existe.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/saul-greyna/Sharp-Images.git
   cd Sharp-Images
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Uso

1. Crea una carpeta llamada `images` en la raíz del proyecto (si no existe) y coloca dentro las imágenes que quieras convertir (jpg, png, etc., cualquier formato soportado por sharp).

   ```bash
   mkdir images
   # copia tus imágenes dentro de images/
   ```

2. Ejecuta el script:
   ```bash
   node index.js
   ```

   También puedes usar el script de npm definido en `package.json`:
   ```bash
   npm test
   ```
   (Internamente ejecuta `node index.js`).

3. Al finalizar, revisa la carpeta `webp/`: ahí encontrarás cada imagen convertida a `.webp`, redimensionada a 390x584 px, con el nombre `perfil-<nombre-normalizado>.webp`.

   La consola mostrará un mensaje por cada archivo procesado, por ejemplo:
   ```
   Convertida: webp/perfil-juan-perez.webp
   ```

## Detalles técnicos del redimensionado

El script usa la siguiente configuración de `sharp`:

```js
await sharp(inputPath)
    .resize(390, 584, {
        position: 'center'
    })
    .webp({
        quality: 95
    })
    .toFile(outputPath);
```

- **Dimensiones fijas:** 390 px de ancho x 584 px de alto.
- **Recorte/posición:** `center` — sharp recorta la imagen desde el centro para ajustarla a esas dimensiones (comportamiento por defecto `cover` de sharp).
- **Formato de salida:** WebP con calidad 95.

## Personalización

Si quieres ajustar el comportamiento, puedes editar directamente `index.js`:

| Qué cambiar | Dónde |
|---|---|
| Carpeta de entrada | Variable `inputDir` (por defecto `./images`) |
| Carpeta de salida | Variable `outputDir` (por defecto `./webp`) |
| Tamaño de salida | Parámetros de `.resize(390, 390, ...)` |
| Calidad WebP | Parámetro `quality` dentro de `.webp({...})` |
| Prefijo del nombre de archivo | Cadena `perfil-` dentro de `outputPath` |

## Dependencias

| Paquete | Versión |
|---|---|
| [sharp](https://www.npmjs.com/package/sharp) | ^0.34.5 |

## Licencia

`UNLICENSED` (uso privado, según `package.json`).
