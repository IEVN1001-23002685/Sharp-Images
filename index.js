const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Las rutas se resuelven desde __dirname. Antes eran './images' y './webp', que
// dependen del directorio de trabajo: ejecutar el script desde otro sitio
// escribia en la carpeta equivocada o fallaba al no encontrar la entrada.
const inputDir = path.join(__dirname, 'images');
const outputDir = path.join(__dirname, 'webp');

const ANCHO = 600;
const ALTO = 600;

// Sharp falla si el archivo no es una imagen. Sin este filtro, un LEAME.txt o
// un .DS_Store dentro de images/ abortaba el lote completo con un stack trace.
const EXTENSIONES_IMAGEN = new Set([
    '.jpg',
    '.jpeg',
    '.jfif',
    '.png',
    '.webp',
    '.gif',
    '.tif',
    '.tiff',
    '.avif',
    '.bmp',
    '.heif',
    '.heic',
]);

function esImagen(file) {
    // Los archivos ocultos y los ._ de macOS no son imagenes reales.
    if (file.startsWith('.') || file.startsWith('._')) {
        return false;
    }

    return EXTENSIONES_IMAGEN.has(path.extname(file).toLowerCase());
}

function normalizar(file) {
    return path.parse(file).name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\./g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, '-');
}

async function convertImages() {
    fs.mkdirSync(outputDir, { recursive: true });

    if (!fs.existsSync(inputDir)) {
        throw new Error(
            `No existe la carpeta de entrada: ${inputDir}\n` +
            'Crea la carpeta "images" y coloca ahi las imagenes a convertir.'
        );
    }

    const files = fs.readdirSync(inputDir).filter(esImagen).sort();

    if (files.length === 0) {
        throw new Error(`No hay imagenes en ${inputDir}`);
    }

    console.log(`Entradas: ${files.length}`);

    // Varios nombres distintos pueden normalizar al mismo archivo de salida
    // ("Juan Perez.jpg" y "Juan-Perez.jpg" -> juan-perez.webp). El segundo
    // sobrescribia al primero sin avisar y se perdia una imagen, asi que se
    // detectan antes de escribir nada.
    const destinos = new Map();
    const colisiones = [];

    for (const file of files) {
        const destino = path.join(outputDir, `${normalizar(file)}.webp`);

        const previa = destinos.get(destino);

        if (previa) {
            colisiones.push([file, previa, path.basename(destino)]);
        } else {
            destinos.set(destino, file);
        }
    }

    // Una colision cuenta como error, no como aviso: una imagen sin convertir
    // es un fallo del trabajo, y reportar "Errores: 0" mientras se pierde un
    // archivo hides el problema.
    let errores = colisiones.length;

    for (const [file, previa, salida] of colisiones) {
        console.error(
            `ERROR ${file} genera el mismo nombre que ${previa} ` +
            `(${salida}). Se omite para no sobrescribirlo.`
        );
    }

    let convertidas = 0;

    for (const [destino, file] of destinos) {
        const origen = path.join(inputDir, file);

        try {
            await sharp(origen)
                .resize(ANCHO, ALTO, {
                    position: 'stretch',    
                })
                .webp({
                    quality: 80,
                })
                .toFile(destino);

            console.log(`Convertida: ${path.relative(__dirname, destino)}`);

            convertidas++;
        } catch (error) {
            // Un archivo corrupto o con un formato que sharp no soporta ya no
            // detiene el resto del lote.
            console.error(`ERROR ${file}: ${error.message}`);

            errores++;
        }
    }

    console.log('');
    console.log(`Convertidas: ${convertidas}`);
    console.log(`Errores: ${errores}`);

    if (errores > 0) {
        throw new Error(`${errores} archivo(s) no pudieron convertirse`);
    }
}

// Sin este catch, un fallo se reportaba como rechazo no manejado con el stack
// trace completo de sharp, sin indicar que archivo era.
convertImages().catch((error) => {
    console.error('');
    console.error(`Fallo la conversion: ${error.message}`);

    process.exitCode = 1;
});