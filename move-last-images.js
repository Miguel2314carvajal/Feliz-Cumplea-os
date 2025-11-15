const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src', 'data', 'initialData.js');
let content = fs.readFileSync(filePath, 'utf8');

// Buscar el array de imágenes completo
// Patrón: images: [ ... ]
const imagesPattern = /images:\s*\[([\s\S]*?)\]\s*,?\s*(?=\n\s*\};?)/;

const match = content.match(imagesPattern);

if (match) {
  const imagesArrayContent = match[1];
  
  // Contar objetos (cada objeto tiene { ... })
  // Buscar todos los objetos completos
  const objects = [];
  let currentObj = '';
  let depth = 0;
  let inString = false;
  let escapeNext = false;
  
  for (let i = 0; i < imagesArrayContent.length; i++) {
    const char = imagesArrayContent[i];
    
    if (escapeNext) {
      currentObj += char;
      escapeNext = false;
      continue;
    }
    
    if (char === '\\') {
      currentObj += char;
      escapeNext = true;
      continue;
    }
    
    if (char === '"' && !escapeNext) {
      inString = !inString;
      currentObj += char;
      continue;
    }
    
    if (!inString) {
      if (char === '{') {
        depth++;
        currentObj += char;
      } else if (char === '}') {
        depth--;
        currentObj += char;
        if (depth === 0 && currentObj.trim()) {
          objects.push(currentObj.trim());
          currentObj = '';
        }
      } else {
        currentObj += char;
      }
    } else {
      currentObj += char;
    }
  }
  
  if (objects.length >= 2) {
    console.log(`Encontradas ${objects.length} imágenes`);
    
    // Las dos últimas
    const lastTwo = objects.slice(-2);
    const remaining = objects.slice(0, -2);
    
    // Construir nuevo array de imágenes
    let newImagesArray;
    if (remaining.length > 0) {
      newImagesArray = 'images: [\n    ' + remaining.join(',\n    ') + '\n  ]';
    } else {
      newImagesArray = 'images: []';
    }
    
    // Reemplazar en el contenido
    content = content.replace(imagesPattern, newImagesArray);
    
    // Agregar letterImages antes del cierre
    const letterImagesContent = ',\n  \n  // Imágenes iniciales para la carta (Opción 3) - 2 cuadros pequeños\n  letterImages: [\n    ' + lastTwo.join(',\n    ') + '\n  ]';
    
    // Buscar el cierre del objeto
    content = content.replace(/(\s*)\};?\s*$/, letterImagesContent + '\n$1}');
    
    // Guardar
    fs.writeFileSync(filePath, content, 'utf8');
    
    console.log(`✅ Movidas 2 imágenes a letterImages`);
    console.log(`   - Quedan ${remaining.length} imágenes en 'images'`);
    console.log(`   - Agregadas 2 imágenes a 'letterImages'`);
  } else {
    console.log(`❌ No hay suficientes imágenes (solo ${objects.length})`);
  }
} else {
  console.log('❌ No se encontró el patrón de imágenes');
}

