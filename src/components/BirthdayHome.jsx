import { useState } from 'react'

const BirthdayHome = ({ name, onGiftClick, onNameChange }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [tempName, setTempName] = useState(name)

  const handleNameClick = () => {
    setIsEditing(true)
  }

  const handleNameBlur = () => {
    setIsEditing(false)
    onNameChange(tempName || 'NAME')
  }

  const handleNameKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleNameBlur()
    }
  }

  return (
    <div className="birthday-container min-h-screen flex flex-col items-center justify-center p-4">
      <div className="birthday-card bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full border border-blue-200">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="birthday-title text-5xl md:text-7xl font-bold mb-2 animate-fade-in">
            Feliz Cumpleaños
          </h1>
          {isEditing ? (
            <input
              type="text"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onBlur={handleNameBlur}
              onKeyPress={handleNameKeyPress}
              className="birthday-name-input text-4xl md:text-6xl font-bold text-center bg-transparent border-b-2 border-blue-400 outline-none w-full"
              autoFocus
            />
          ) : (
            <h2 
              className="birthday-name text-4xl md:text-6xl font-bold cursor-pointer hover:opacity-90 transition-opacity"
              onClick={handleNameClick}
            >
              {name}!
            </h2>
          )}
        </div>

        {/* Instruction */}
        <p className="birthday-instruction text-center text-lg md:text-xl mb-10 font-normal">
          HAZ CLICK EN EL REGALO PARA ABRIR TU SORPRESA
        </p>

        {/* Gift Box - Image */}
        <div className="flex justify-center">
          <div
            className="relative cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95"
            onClick={onGiftClick}
          >
            <img 
              src="/gift-box.png" 
              alt="Regalo de cumpleaños" 
              className="gift-box-image"
              onError={(e) => {
                // Si la imagen no existe, usar un placeholder SVG
                e.target.style.display = 'none'
                e.target.nextSibling.style.display = 'block'
              }}
            />
            {/* Fallback SVG si la imagen no existe */}
            <svg 
              className="gift-box-image gift-box-fallback" 
              width="200" 
              height="200" 
              viewBox="0 0 200 200" 
              style={{ display: 'none' }}
            >
              <rect x="40" y="60" width="120" height="100" fill="#3b82f6" stroke="#1e3a8a" strokeWidth="3"/>
              <rect x="40" y="40" width="120" height="20" fill="#60a5fa" stroke="#1e3a8a" strokeWidth="3"/>
              <line x1="100" y1="40" x2="100" y2="160" stroke="#1e3a8a" strokeWidth="3"/>
              <line x1="40" y1="100" x2="160" y2="100" stroke="#1e3a8a" strokeWidth="3"/>
              <circle cx="100" cy="50" r="8" fill="#1e3a8a"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BirthdayHome

