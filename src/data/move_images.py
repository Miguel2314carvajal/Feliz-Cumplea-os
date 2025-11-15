import re
import json

# Leer el archivo
with open('initialData.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Buscar el array de imágenes usando regex
# El patrón busca: images: [ ... ]
pattern = r'images:\s*\[(.*?)\]\s*,?\s*'
match = re.search(pattern, content, re.DOTALL)

if match:
    images_str = match.group(1).strip()
    
    # Dividir por objetos (cada objeto termina con },)
    # Necesitamos encontrar los objetos completos
    image_objects = []
    current_obj = ""
    brace_count = 0
    in_string = False
    escape_next = False
    
    for char in images_str:
        if escape_next:
            current_obj += char
            escape_next = False
            continue
            
        if char == '\\':
            current_obj += char
            escape_next = True
            continue
            
        if char == '"' and not escape_next:
            in_string = not in_string
            current_obj += char
            continue
            
        if not in_string:
            if char == '{':
                brace_count += 1
                current_obj += char
            elif char == '}':
                brace_count -= 1
                current_obj += char
                if brace_count == 0:
                    # Objeto completo
                    image_objects.append(current_obj.strip())
                    current_obj = ""
            else:
                current_obj += char
        else:
            current_obj += char
    
    if len(image_objects) >= 2:
        # Obtener las dos últimas imágenes
        last_two = image_objects[-2:]
        remaining = image_objects[:-2]
        
        # Construir el nuevo array de imágenes
        if remaining:
            new_images_array = 'images: [\n    ' + ',\n    '.join(remaining) + '\n  ]'
        else:
            new_images_array = 'images: []'
        
        # Reemplazar el array de imágenes
        content = re.sub(pattern, new_images_array + '\n', content, flags=re.DOTALL)
        
        # Agregar letterImages antes del cierre del objeto
        letter_images_str = ',\n  \n  // Imágenes iniciales para la carta (Opción 3) - 2 cuadros pequeños\n  letterImages: [\n    ' + ',\n    '.join(last_two) + '\n  ]'
        
        # Buscar el cierre del objeto y agregar letterImages antes
        content = re.sub(r'(\s*)\};?\s*$', letter_images_str + r'\n\1}', content)
        
        # Guardar el archivo
        with open('initialData.js', 'w', encoding='utf-8') as f:
            f.write(content)
        
        print(f'✅ Imágenes movidas exitosamente:')
        print(f'   - {len(remaining)} imágenes quedan en el array "images"')
        print(f'   - 2 imágenes movidas a "letterImages"')
    else:
        print('❌ No hay suficientes imágenes en el array')
else:
    print('❌ No se encontró el array de imágenes')

