import { useState } from 'react'
import ImagesTab from './tabs/ImagesTab'
import VideoTab from './tabs/VideoTab'
import LetterTab from './tabs/LetterTab'

const GiftTabs = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState(null)

  const tabs = [
    { id: 'images', label: 'Fotos' },
    { id: 'video', label: 'Video' },
    { id: 'letter', label: 'Carta' }
  ]

  return (
    <div className="gift-tabs-container min-h-screen p-4 py-8 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto">
        {/* White Panel */}
        <div className="gift-tabs-panel bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Header */}
          {!activeTab && (
            <div className="text-center mb-10">
              <h1 className="gift-tabs-title text-5xl md:text-6xl font-bold mb-4">
                REGALOS PARA TI
              </h1>
              <p className="gift-tabs-subtitle text-lg md:text-xl font-normal">
                HAZ CLICK EN CUALQUIER REGALO PARA ABRIR
              </p>
            </div>
          )}

          {/* Gift Options */}
          {!activeTab ? (
            <div className="gift-options-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Photos Option - Option 1 */}
              <div
                onClick={() => setActiveTab('images')}
                className="gift-option-card cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="gift-option-icon">
                  <img 
                    src="/gift-option-1.png" 
                    alt="Fotos" 
                    className="gift-option-image"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>

              {/* Video Option - Option 2 */}
              <div
                onClick={() => setActiveTab('video')}
                className="gift-option-card cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="gift-option-icon">
                  <img 
                    src="/gift-option-2.png" 
                    alt="Video" 
                    className="gift-option-image"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>

              {/* Letter Option - Option 3 */}
              <div
                onClick={() => setActiveTab('letter')}
                className="gift-option-card cursor-pointer transform transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <div className="gift-option-icon">
                  <img 
                    src="/gift-option-3.png" 
                    alt="Carta" 
                    className="gift-option-image"
                    onError={(e) => {
                      e.target.style.display = 'none'
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="gift-tab-content">
              {activeTab === 'images' && <ImagesTab />}
              {activeTab === 'video' && <VideoTab />}
              {activeTab === 'letter' && <LetterTab />}
              
              {/* Back Button */}
              <div className="text-center mt-8">
                <button
                  onClick={() => setActiveTab(null)}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
                >
                  ← Volver a opciones
                </button>
              </div>
            </div>
          )}

          {/* Back to Home Button */}
          {!activeTab && (
            <div className="text-center mt-10">
              <button
                onClick={onBack}
                className="back-home-button px-8 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-medium"
              >
                ← Volver al inicio
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default GiftTabs

