# 📸 Guía para Agregar Fotos

## 📍 Diferencia entre las Opciones

### **Opción 1: FOTOGRAFÍAS** (Galería Grande)
- **Ubicación:** Primera opción de regalos
- **Función:** Galería grande con muchos cuadros para fotos
- **Cómo subir:** 
  - Click en cualquier cuadro vacío O
  - Click en el botón "Subir Fotos" (abajo a la izquierda)
  - Selecciona una o varias fotos
- **Almacenamiento:** Se guardan en `localStorage` con la clave `birthday_images`

### **Opción 3: CARTA** (2 Cuadros Pequeños)
- **Ubicación:** Tercera opción de regalos
- **Función:** 2 cuadros pequeños a la izquierda de la carta (solo decorativos)
- **Cómo subir:** Click en cualquiera de los 2 cuadros pequeños
- **Almacenamiento:** Se guardan en `localStorage` con la clave `birthday_letter_images`
- **Nota:** Estos son diferentes a las fotos de la galería

## 🖼️ Cómo Subir Fotos en la Opción 1 (Galería)

### Método 1: Desde la Aplicación (Recomendado para uso personal)

1. **Abre la aplicación** en el navegador
2. **Click en el regalo** para abrir las opciones
3. **Click en la primera opción** (FOTOGRAFÍAS)
4. **Click en el botón "Subir Fotos"** (abajo a la izquierda) o en cualquier cuadro vacío
5. **Selecciona las fotos** que quieres subir (puedes seleccionar varias)
6. **Las fotos se guardarán automáticamente** en el navegador

⚠️ **Importante:** Las fotos se guardan en el navegador (localStorage). Si alguien limpia el cache, se perderán. Para que las fotos estén siempre disponibles, usa el Método 2.

### Método 2: Agregar Fotos Iniciales (Recomendado para despliegue)

Si quieres que las fotos estén desde el inicio y no se pierdan:

1. **Convierte tus fotos a base64:**
   - Puedes usar esta herramienta online: https://www.base64-image.de/
   - O usa este código HTML (guárdalo como `convertir-fotos.html`):

```html
<!DOCTYPE html>
<html>
<head>
    <title>Convertir Fotos a Base64</title>
</head>
<body>
    <h2>Convierte tus fotos a Base64</h2>
    <input type="file" id="fileInput" multiple accept="image/*">
    <button onclick="convertirFotos()">Convertir Fotos</button>
    <div id="resultado"></div>

    <script>
        function convertirFotos() {
            const input = document.getElementById('fileInput');
            const files = input.files;
            const resultado = document.getElementById('resultado');
            resultado.innerHTML = '<h3>Resultado (copia esto):</h3><textarea style="width:100%;height:400px;">';
            
            const imagenes = [];
            let procesadas = 0;
            
            Array.from(files).forEach((file, index) => {
                const reader = new FileReader();
                reader.onload = function(e) {
                    imagenes.push({
                        id: Date.now() + index,
                        url: e.target.result
                    });
                    procesadas++;
                    
                    if (procesadas === files.length) {
                        resultado.innerHTML += JSON.stringify(imagenes, null, 2);
                        resultado.innerHTML += '</textarea>';
                        alert('¡Conversión completa! Copia el código JSON y pégalo en initialData.js');
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    </script>
</body>
</html>
```

2. **Abre el archivo HTML** en tu navegador
3. **Selecciona las fotos** que quieres convertir
4. **Copia el código JSON** que aparece
5. **Edita `src/data/initialData.js`** y pega las fotos:

```javascript
export const initialData = {
  name: 'Liliana',
  letter: { ... },
  video: { ... },
  images: [
    // Pega aquí el array de imágenes que copiaste
    {
      id: 1234567890,
      url: 'data:image/jpeg;base64,/9j/4AAQSkZJRg...'
    },
    {
      id: 1234567891,
      url: 'data:image/jpeg;base64,/9j/4AAQSkZJRg...'
    }
    // ... más fotos
  ]
}
```

6. **Vuelve a construir y desplegar:**
   ```bash
   npm run build
   ```

## 📝 Resumen de Almacenamiento

| Opción | Dónde se Guardan | Clave localStorage | Cuántas Fotos |
|--------|------------------|-------------------|---------------|
| **Opción 1: FOTOGRAFÍAS** | Galería grande | `birthday_images` | Ilimitadas (hasta 13 en el layout) |
| **Opción 3: CARTA** | 2 cuadros pequeños | `birthday_letter_images` | Solo 2 |

## 💡 Recomendaciones

1. **Para uso personal:** Usa el Método 1 (subir desde la app)
2. **Para despliegue en Netlify:** Usa el Método 2 (fotos iniciales en código)
3. **Tamaño de fotos:** Intenta que las fotos no sean muy grandes (máx 2-3MB cada una) para mejor rendimiento
4. **Formato:** JPG o PNG funcionan perfectamente

## 🔧 Solución de Problemas

**¿Las fotos no se ven después de desplegar?**
- Las fotos en localStorage solo se ven en el navegador donde se subieron
- Para que todos vean las fotos, agrégalas como fotos iniciales (Método 2)

**¿Quiero cambiar las fotos después de desplegar?**
- Edita `src/data/initialData.js`
- Ejecuta `npm run build`
- Vuelve a desplegar en Netlify

**¿Las fotos ocupan mucho espacio?**
- Comprime las fotos antes de convertirlas a base64
- Usa herramientas como TinyPNG o ImageOptim

