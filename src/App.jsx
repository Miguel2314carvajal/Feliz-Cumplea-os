import { useState, useEffect } from 'react'
import BirthdayHome from './components/BirthdayHome'
import GiftTabs from './components/GiftTabs'
import { initialData } from './data/initialData'
import './App.css'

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

function App() {
  const [giftOpened, setGiftOpened] = useState(false)
  const [name, setName] = useState(initialData.name)

  useEffect(() => {
    // Cargar datos guardados o usar datos iniciales
    const savedName = storage.get('birthday_name', initialData.name)
    setName(savedName)
    
    // Inicializar otros datos si no existen
    if (!storage.get('birthday_letter', null)) {
      storage.set('birthday_letter', initialData.letter)
    }
    if (!storage.get('birthday_video', null)) {
      storage.set('birthday_video', initialData.video)
    }
    if (!storage.get('birthday_images', null)) {
      storage.set('birthday_images', initialData.images)
    }
    if (!storage.get('birthday_letter_images', null)) {
      storage.set('birthday_letter_images', initialData.letterImages || [null, null])
    }
  }, [])

  const handleGiftClick = () => {
    setGiftOpened(true)
  }

  const handleBackToHome = () => {
    setGiftOpened(false)
  }

  const handleNameChange = (newName) => {
    setName(newName)
    storage.set('birthday_name', newName)
  }

  return (
    <div>
      {!giftOpened ? (
        <BirthdayHome 
          name={name} 
          onGiftClick={handleGiftClick}
          onNameChange={handleNameChange}
        />
      ) : (
        <GiftTabs onBack={handleBackToHome} />
      )}
    </div>
  )
}

export default App

