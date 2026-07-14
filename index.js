const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = './images';
const outputDir = './webp';

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

async function convertImages() {

    const files = fs.readdirSync(inputDir);

    for (const file of files) {
        const inputPath = path.join(inputDir, file);
        const filename = path.parse(file).name;
        const newFilename = filename.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\./g, '').trim().toLowerCase().replace(/\s+/g, '-');
        const outputPath = path.join(outputDir, `perfil-${newFilename}.webp`);

        await sharp(inputPath)
            .resize(390, 584, {
                position: 'center'
            })
            .webp({
                quality: 95
            })
            .toFile(outputPath);

        console.log(`Convertida: ${outputPath}`);
    }
}

convertImages();