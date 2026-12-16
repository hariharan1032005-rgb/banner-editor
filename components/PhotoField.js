'use client'

import { useRef } from 'react'

export default function PhotoField({ photo, onUpload }) {
  const fileInputRef = useRef(null)

  const openFilePicker = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please choose an image file (PNG, JPG, WEBP...).')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result) // base64 data URL -> shows in the preview
      }
    }
    reader.onerror = () => {
      alert('Sorry, the image could not be read. Please try another file.')
    }
    reader.readAsDataURL(file)

    // Allow picking the same file again later
    event.target.value = ''
  }

  return (
    <div
      className="photo-field"
      title="Click to upload a photo"
      onClick={openFilePicker}
    >
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="Profile" className="photo-img" />
      ) : (
        <div className="photo-placeholder">
          <span className="photo-icon">+</span>
          <span className="photo-label">Upload Photo</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="photo-file-input"
        onClick={(e) => e.stopPropagation() /* prevents the infinite click loop bug */}
        onChange={handleFileChange}
      />
    </div>
  )
}
