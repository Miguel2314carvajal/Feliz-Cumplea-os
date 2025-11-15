import { useState, useEffect } from 'react'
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

const VideoTab = () => {
  const [videoUrl, setVideoUrl] = useState(initialData.video.url)
  const [videoId, setVideoId] = useState(initialData.video.videoId)
  const [videoTitle, setVideoTitle] = useState(initialData.video.title)
  const [saving, setSaving] = useState(false)
  const [showUrlInput, setShowUrlInput] = useState(false)

  useEffect(() => {
    loadVideo()
  }, [])

  const loadVideo = () => {
    const savedVideo = storage.get('birthday_video', initialData.video)
    setVideoUrl(savedVideo.url || '')
    setVideoId(savedVideo.videoId || '')
    setVideoTitle(savedVideo.title || initialData.video.title)
  }

  const extractVideoId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return (match && match[2].length === 11) ? match[2] : null
  }

  const handleUrlChange = (e) => {
    const url = e.target.value
    setVideoUrl(url)
    const id = extractVideoId(url)
    setVideoId(id || '')
    
    // Guardar automáticamente después de un delay
    if (id) {
      setSaving(true)
      setTimeout(() => {
        storage.set('birthday_video', { url, videoId: id, title: videoTitle })
        setSaving(false)
      }, 1000)
    }
  }

  const handleTitleChange = (e) => {
    const newTitle = e.target.value
    setVideoTitle(newTitle)
    storage.set('birthday_video', { url: videoUrl, videoId, title: newTitle })
  }

  const handleCopyLink = () => {
    if (videoUrl) {
      navigator.clipboard.writeText(videoUrl)
      alert('Link copiado al portapapeles')
    }
  }

  const getYouTubeUrl = () => {
    if (videoId) {
      return `https://www.youtube.com/watch?v=${videoId}`
    }
    return videoUrl || '#'
  }

  return (
    <div className="video-tab-container w-full">
      {/* URL Input Toggle Button */}
      <div className="video-url-section">
        <button
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="video-url-toggle-btn"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
          <span>{showUrlInput ? 'Ocultar' : 'Agregar'} URL de YouTube</span>
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            className={showUrlInput ? 'rotate-180' : ''}
            style={{ transition: 'transform 0.3s' }}
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        
        {/* URL Input - Collapsible */}
        {showUrlInput && (
          <div className="video-url-input-container">
            <input
              type="text"
              value={videoUrl}
              onChange={handleUrlChange}
              placeholder="https://www.youtube.com/watch?v=..."
              className="video-url-input"
              autoFocus
            />
            {saving && <span className="video-saving-indicator">Guardando...</span>}
          </div>
        )}
      </div>

      {/* Video Player Container */}
      <div className="video-player-wrapper">
          {/* Video Title Bar */}
          <div className="video-title-bar">
          <div className="video-profile-icon"></div>
          <input
            type="text"
            value={videoTitle}
            onChange={handleTitleChange}
            className="video-title-input"
            placeholder="Título del video"
          />
          <button onClick={handleCopyLink} className="video-copy-link">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            </svg>
          </button>
        </div>

        {/* Video Display */}
        <div className="video-display">
          {videoId ? (
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="video-iframe"
            ></iframe>
          ) : (
            <div className="video-placeholder">
              <div className="beach-scene">
                <div className="beach-sky"></div>
                <div className="beach-ocean"></div>
                <div className="beach-sand"></div>
                <div className="beach-figures">
                  <div className="beach-figure figure-left">
                    <div className="figure-head"></div>
                    <div className="figure-body"></div>
                  </div>
                  <div className="beach-figure figure-right">
                    <div className="figure-head"></div>
                    <div className="figure-body"></div>
                  </div>
                </div>
              </div>
              <div className="play-button-red">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="white">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* Watch on YouTube Button */}
        <a
          href={getYouTubeUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="watch-youtube-button"
        >
          Watch on YouTube
        </a>

        {/* Playback Controls */}
        <div className="video-controls">
          <button className="control-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4V1L8 5l4 4V6c3.31 0 6 2.69 6 6 0 1.01-.25 1.97-.7 2.8l1.46 1.46C19.54 15.03 20 13.57 20 12c0-4.42-3.58-8-8-8zm0 14c-3.31 0-6-2.69-6-6 0-1.01.25-1.97.7-2.8L5.24 7.74C4.46 8.97 4 10.43 4 12c0 4.42 3.58 8 8 8v3l4-4-4-4v3z" />
            </svg>
          </button>
          <button className="control-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
            </svg>
          </button>
          <button className="control-btn control-play-large">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
          <button className="control-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
            </svg>
          </button>
          <button className="control-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
            </svg>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="video-progress-bar">
          <div className="video-progress-fill"></div>
        </div>
      </div>
    </div>
  )
}

export default VideoTab

