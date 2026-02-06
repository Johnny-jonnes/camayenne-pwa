/**
 * Script de génération des icônes PWA
 * Exécuter : node generate-icons.js
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const inputSvg = 'assets/icons/icon.svg';
const outputDir = 'assets/icons';

// Créer le dossier si nécessaire
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

// Générer chaque taille
sizes.forEach(size => {
    sharp(inputSvg)
        .resize(size, size)
        .png()
        .toFile(path.join(outputDir, `icon-${size}.png`))
        .then(() => console.log(`✅ icon-${size}.png créé`))
        .catch(err => console.error(`❌ Erreur ${size}:`, err));
});