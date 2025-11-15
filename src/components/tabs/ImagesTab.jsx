import { useState, useRef, useEffect } from 'react'

// Funciones para guardar en localStorage
const storage = {
  get: (key, defaultValue) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.error('Error guardando en localStorage:', error)
    }
  }
}

const ImagesTab = () => {
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    loadImages()
  }, [])

  const loadImages = () => {
    const savedImages = storage.get('birthday_images', [])
    setImages(savedImages)
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    const imageFiles = files.filter(file => file.type.startsWith('image/'))
    
    if (imageFiles.length === 0) return

    setUploading(true)
    
    // Convertir imágenes a base64 y guardar
    const newImages = []
    let processed = 0
    
    imageFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        newImages.push({
          id: Date.now() + Math.random(),
          url: e.target.result
        })
        processed++
        
        if (processed === imageFiles.length) {
          const updatedImages = [...images, ...newImages]
          setImages(updatedImages)
          storage.set('birthday_images', updatedImages)
          setUploading(false)
          fileInputRef.current.value = '' // Limpiar input
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const handleRemoveImage = (imageId) => {
    const updatedImages = images.filter(img => (img._id || img.id) !== imageId)
    setImages(updatedImages)
    storage.set('birthday_images', updatedImages)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  // Dividir imágenes en grupos para el layout - 2 columnas a cada lado
  const leftColumn1 = images.slice(0, 2)
  const leftColumn2 = images.slice(2, 4)
  const centerStrip = images.slice(4, 9)
  const rightColumn1 = images.slice(9, 11)
  const rightColumn2 = images.slice(11, 13)

  const renderPhotoFrame = (image, key, frameNumber) => (
    <div key={key} className="photo-frame">
      {image?.url ? (
        <img src={image.url} alt="Photo" className="photo-image" />
      ) : (
        <div className="photo-placeholder">
          <div className="placeholder-landscape">
            <div className="placeholder-sky">
              <div className="placeholder-cloud"></div>
            </div>
            <div className="placeholder-hills"></div>
          </div>
        </div>
      )}
      <div className="photo-text">TEXT HERE</div>
    </div>
  )

  return (
    <div className="images-gallery-container w-full">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="gift-tabs-title text-5xl md:text-6xl font-bold mb-4">
          FOTOGRAFÍAS
        </h1>
      </div>
      
      {/* Main Gallery Area */}
      <div className="gallery-main-area">
        {/* Left Side - 2 Columns */}
        <div className="gallery-side-columns">
          {/* Left Column 1 */}
          <div className="gallery-column">
            {leftColumn1.map((image, idx) => renderPhotoFrame(image, image?.id || `left1-${idx}`, 1 + idx))}
            {Array.from({ length: Math.max(2 - leftColumn1.length, 0) }).map((_, idx) => (
              <div key={`empty-left1-${idx}`} className="photo-frame">
                <div className="photo-placeholder">
                  <div className="placeholder-landscape">
                    <div className="placeholder-sky">
                      <div className="placeholder-cloud"></div>
                    </div>
                    <div className="placeholder-hills"></div>
                  </div>
                </div>
                <div className="photo-text">TEXT HERE</div>
              </div>
            ))}
          </div>
          {/* Left Column 2 */}
          <div className="gallery-column">
            {leftColumn2.map((image, idx) => renderPhotoFrame(image, image?.id || `left2-${idx}`, 3 + idx))}
            {Array.from({ length: Math.max(2 - leftColumn2.length, 0) }).map((_, idx) => (
              <div key={`empty-left2-${idx}`} className="photo-frame">
                <div className="photo-placeholder">
                  <div className="placeholder-landscape">
                    <div className="placeholder-sky">
                      <div className="placeholder-cloud"></div>
                    </div>
                    <div className="placeholder-hills"></div>
                  </div>
                </div>
                <div className="photo-text">TEXT HERE</div>
              </div>
            ))}
          </div>
        </div>

        {/* Center Strip - Vertical */}
        <div className="gallery-center-strip">
          <div className="strip-dispenser"></div>
          <div className="strip-container-scroll">
            {centerStrip.map((image, idx) => (
              <div key={image.id} className="strip-photo">
                {image.url ? (
                  <img src={image.url} alt="Photo" className="strip-image" />
                ) : (
                  <div className="strip-placeholder">
                    <div className="placeholder-landscape">
                      <div className="placeholder-sky">
                        <div className="placeholder-cloud"></div>
                      </div>
                      <div className="placeholder-hills"></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
            {/* Fill empty slots - show at least 5 */}
            {Array.from({ length: Math.max(5 - centerStrip.length, 0) }).map((_, idx) => (
              <div key={`empty-strip-${idx}`} className="strip-photo">
                <div className="strip-placeholder">
                  <div className="placeholder-landscape">
                    <div className="placeholder-sky">
                      <div className="placeholder-cloud"></div>
                    </div>
                    <div className="placeholder-hills"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - 2 Columns */}
        <div className="gallery-side-columns">
          {/* Right Column 1 */}
          <div className="gallery-column">
            {rightColumn1.map((image, idx) => renderPhotoFrame(image, image?.id || `right1-${idx}`, 9 + idx))}
            {Array.from({ length: Math.max(2 - rightColumn1.length, 0) }).map((_, idx) => (
              <div key={`empty-right1-${idx}`} className="photo-frame">
                <div className="photo-placeholder">
                  <div className="placeholder-landscape">
                    <div className="placeholder-sky">
                      <div className="placeholder-cloud"></div>
                    </div>
                    <div className="placeholder-hills"></div>
                  </div>
                </div>
                <div className="photo-text">TEXT HERE</div>
              </div>
            ))}
          </div>
          {/* Right Column 2 */}
          <div className="gallery-column">
            {rightColumn2.map((image, idx) => renderPhotoFrame(image, image?.id || `right2-${idx}`, 11 + idx))}
            {Array.from({ length: Math.max(2 - rightColumn2.length, 0) }).map((_, idx) => (
              <div key={`empty-right2-${idx}`} className="photo-frame">
                <div className="photo-placeholder">
                  <div className="placeholder-landscape">
                    <div className="placeholder-sky">
                      <div className="placeholder-cloud"></div>
                    </div>
                    <div className="placeholder-hills"></div>
                  </div>
                </div>
                <div className="photo-text">TEXT HERE</div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  )
}

export default ImagesTab

