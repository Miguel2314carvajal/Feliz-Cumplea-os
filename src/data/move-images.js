const fs = require('fs');
const path = require('path');

// Leer el archivo
const filePath = path.join(__dirname, 'initialData.js');
let content = fs.readFileSync(filePath, 'utf8');

// Buscar el array de imágenes y extraer las dos últimas
// El patrón es: images: [ ... ]
const imagesMatch = content.match(/images:\s*\[([\s\S]*?)\]\s*,?\s*$/m);

if (imagesMatch) {
  const imagesArrayStr = imagesMatch[1];
  
  // Dividir por objetos (cada objeto termina con },)
  const imageObjects = imagesArrayStr.split(/},\s*(?=\{)/).filter(item => item.trim());
  
  if (imageObjects.length >= 2) {
    // Obtener las dos últimas imágenes
    const lastTwoImages = imageObjects.slice(-2);
    const lastTwoImagesStr = lastTwoImages.map((img, idx) => {
      let imgStr = img.trim();
      // Asegurar que termine con }
      if (!imgStr.endsWith('}')) {
        imgStr = imgStr.replace(/,\s*$/, '') + '}';
      }
      return imgStr;
    }).join(',\n    ');
    
    // Remover las dos últimas del array original
    const remainingImages = imageObjects.slice(0, -2);
    const remainingImagesStr = remainingImages.map((img, idx) => {
      let imgStr = img.trim();
      if (!imgStr.endsWith('}')) {
        imgStr = imgStr.replace(/,\s*$/, '') + '}';
      }
      return imgStr;
    }).join(',\n    ');
    
    // Reemplazar el array de imágenes
    const newImagesArray = remainingImages.length > 0 
      ? `images: [\n    ${remainingImagesStr}\n  ]`
      : `images: []`;
    
    content = content.replace(/images:\s*\[[\s\S]*?\]\s*,?\s*$/m, newImagesArray);
    
    // Agregar letterImages antes del cierre del objeto
    const letterImagesStr = `,\n  \n  // Imágenes iniciales para la carta (Opción 3) - 2 cuadros pequeños\n  letterImages: [\n    ${lastTwoImagesStr}\n  ]`;
    
    // Buscar el cierre del objeto y agregar letterImages antes
    content = content.replace(/(\s*)\};?\s*$/, `${letterImagesStr}\n$1}`);
    
    // Guardar el archivo
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('✅ Imágenes movidas exitosamente:');
    console.log(`   - ${remainingImages.length} imágenes quedan en el array 'images'`);
    console.log(`   - 2 imágenes movidas a 'letterImages'`);
  } else {
    console.log('❌ No hay suficientes imágenes en el array');
  }
} else {
  console.log('❌ No se encontró el array de imágenes');
}

