# 🎉 Guía de Despliegue en Netlify

## 📋 Pasos para Desplegar

### 1. Preparar el Proyecto

El proyecto ya está configurado con:
- ✅ `netlify.toml` - Configuración de Netlify
- ✅ Datos iniciales en `src/data/initialData.js`
- ✅ Build configurado para Vite

### 2. Opción A: Desplegar desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   cd CumpleañosWeb
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin TU_REPOSITORIO_GITHUB
   git push -u origin main
   ```

2. **Conecta con Netlify:**
   - Ve a [netlify.com](https://www.netlify.com/)
   - Inicia sesión o crea una cuenta
   - Click en "Add new site" → "Import an existing project"
   - Conecta con GitHub
   - Selecciona tu repositorio
   - Netlify detectará automáticamente la configuración
   - Click en "Deploy site"

### 3. Opción B: Desplegar desde la Carpeta (Drag & Drop)

1. **Construye el proyecto:**
   ```bash
   cd CumpleañosWeb
   npm install
   npm run build
   ```

2. **Sube a Netlify:**
   - Ve a [netlify.com](https://www.netlify.com/)
   - Inicia sesión
   - Arrastra la carpeta `dist` (que se crea después de `npm run build`) a la zona de "Deploy manually"
   - ¡Listo! Tu sitio estará en línea

### 4. Configuración de Dominio (Opcional)

- Netlify te dará una URL automática tipo: `tu-proyecto.netlify.app`
- Puedes cambiar el nombre en: Site settings → Change site name
- También puedes conectar un dominio personalizado

## 📝 Sobre los Datos

### Datos Iniciales
Los datos iniciales están en `src/data/initialData.js`:
- **Nombre:** Liliana (puedes cambiarlo)
- **Carta:** Texto personalizado
- **Video:** URL de YouTube (vacío por defecto)
- **Imágenes:** Array vacío (se pueden agregar después)

### Persistencia de Datos
- Los datos se guardan en `localStorage` del navegador
- Si alguien limpia el cache, los datos iniciales se restaurarán automáticamente
- Para cambiar los datos iniciales, edita `src/data/initialData.js` y vuelve a desplegar

### Para Agregar Fotos Iniciales
Si quieres que las fotos estén desde el inicio:
1. Convierte las imágenes a base64
2. Agrégalas al array `images` en `initialData.js`
3. Vuelve a desplegar

## 🎨 Personalización

### Cambiar el Nombre
Edita `src/data/initialData.js`:
```javascript
name: 'Liliana'  // Cambia aquí
```

### Cambiar la Carta
Edita `src/data/initialData.js`:
```javascript
letter: {
  title: 'HAPPY BIRTHDAY, MY LOVE!',
  text: 'Tu texto aquí...'
}
```

### Cambiar el Video Inicial
Edita `src/data/initialData.js`:
```javascript
video: {
  url: 'https://www.youtube.com/watch?v=...',
  videoId: 'ID_DEL_VIDEO',
  title: 'Título del video'
}
```

## 🚀 Comandos Útiles

```bash
# Instalar dependencias
npm install

# Desarrollo local
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

## 📦 Estructura del Proyecto

```
CumpleañosWeb/
├── public/              # Imágenes estáticas
│   ├── gift-box.png
│   ├── gift-option-1.png
│   ├── gift-option-2.png
│   └── gift-option-3.png
├── src/
│   ├── data/
│   │   └── initialData.js  # Datos iniciales
│   ├── components/
│   │   ├── BirthdayHome.jsx
│   │   ├── GiftTabs.jsx
│   │   └── tabs/
│   └── App.jsx
├── netlify.toml         # Configuración Netlify
└── package.json
```

## ✅ Checklist Antes de Desplegar

- [ ] Revisar `src/data/initialData.js` con los datos correctos
- [ ] Verificar que todas las imágenes en `public/` estén presentes
- [ ] Probar localmente con `npm run build` y `npm run preview`
- [ ] Verificar que el nombre "Liliana" esté correcto
- [ ] Revisar el texto de la carta

¡Listo para desplegar! 🎉

