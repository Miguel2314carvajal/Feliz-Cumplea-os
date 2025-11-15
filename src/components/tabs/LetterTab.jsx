import { useState, useEffect, useRef } from 'react'
import { initialData } from '../../data/initialData'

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

const LetterTab = () => {
  const [letterTitle, setLetterTitle] = useState(initialData.letter.title)
  const [letterText, setLetterText] = useState(initialData.letter.text)
  const [saving, setSaving] = useState(false)
  const [letterImages, setLetterImages] = useState([null, null])
  const fileInputRef = useRef(null)
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0)

  useEffect(() => {
    loadLetter()
    loadImages()
  }, [])

  const loadLetter = () => {
    const savedLetter = storage.get('birthday_letter', { title: '', text: '' })
    if (savedLetter.title) setLetterTitle(savedLetter.title)
    if (savedLetter.text) setLetterText(savedLetter.text)
  }

  const loadImages = () => {
    const savedImages = storage.get('birthday_letter_images', initialData.letterImages || [null, null])
    setLetterImages(savedImages)
  }

  const saveLetter = () => {
    setSaving(true)
    storage.set('birthday_letter', { title: letterTitle, text: letterText })
    setTimeout(() => {
      setSaving(false)
    }, 500)
  }

  const handleTitleChange = (e) => {
    setLetterTitle(e.target.value)
    clearTimeout(window.letterSaveTimeout)
    window.letterSaveTimeout = setTimeout(() => {
      saveLetter()
    }, 2000)
  }

  const handleTextChange = (e) => {
    setLetterText(e.target.value)
    clearTimeout(window.letterSaveTimeout)
    window.letterSaveTimeout = setTimeout(() => {
      saveLetter()
    }, 2000)
  }

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    const imageFiles = files.filter(file => file.type.startsWith('image/'))
    
    if (imageFiles.length === 0) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const newImages = [...letterImages]
      newImages[currentFrameIndex] = {
        id: Date.now() + Math.random(),
        url: e.target.result
      }
      setLetterImages(newImages)
      storage.set('birthday_letter_images', newImages)
      fileInputRef.current.value = '' // Limpiar input
    }
    reader.readAsDataURL(imageFiles[0])
  }

  const handleFrameClick = (index) => {
    setCurrentFrameIndex(index)
    fileInputRef.current?.click()
  }

  return (
    <div className="letter-tab-container w-full">
      {/* Letter Card Layout */}
      <div className="letter-card">
        {/* Left Side - Film Negatives */}
        <div className="letter-film-strip">
          <div className="film-negative-frame">
            <div className="film-negative-content">
              {letterImages[0]?.url ? (
                <img src={letterImages[0].url} alt="Photo" className="photo-image" />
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
            </div>
            <div className="photo-text">ROBLOX</div>
          </div>

          <div className="film-negative-frame">
            <div className="film-negative-content">
              {letterImages[1]?.url ? (
                <img src={letterImages[1].url} alt="Photo" className="photo-image" />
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
            </div>
            <div className="photo-text">TU CHIQUITA</div>
          </div>
        </div>

        {/* Right Side - Letter Content */}
        <div className="letter-content">
          <div className="letter-editor">
            <input
              type="text"
              value={letterTitle}
              onChange={handleTitleChange}
              className="letter-title-input"
              placeholder="HAPPY BIRTHDAY, MY LOVE!"
            />
            <div className="letter-text-wrapper">
              <div className="letter-text-display">
                {letterText.split('\n').map((paragraph, idx) => {
                  if (paragraph.includes('The love of your life')) {
                    const parts = paragraph.split('The love of your life')
                    return (
                      <p key={idx} className="letter-paragraph">
                        {parts[0]}
                        <span className="letter-underlined">The love of your life</span>
                        {parts[1]}
                      </p>
                    )
                  }
                  return paragraph ? (
                    <p key={idx} className="letter-paragraph">{paragraph}</p>
                  ) : <br key={idx} />
                })}
              </div>
              <textarea
                value={letterText}
                onChange={handleTextChange}
                className="letter-text-input"
                placeholder="Escribe tu mensaje aquí..."
              />
            </div>
            {saving && <div className="letter-saving">Guardando...</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LetterTab

