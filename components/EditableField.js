'use client'

import { useEffect, useRef, useState } from 'react'

export default function EditableField({ value, placeholder, className = '', onChange }) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const startEditing = () => {
    setDraft(value)
    setIsEditing(true)
  }

  const commit = () => {
    onChange(draft.trim())
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <input
        ref={inputRef}
        className={`editable-input ${className}`}
        value={draft}
        placeholder={placeholder}
        size={Math.max(draft.length + 2, 12)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit()
          if (e.key === 'Escape') setIsEditing(false)
        }}
      />
    )
  }

  return (
    <span
      className={`editable-field ${className}`}
      title="Click to edit"
      onClick={startEditing}
    >
      {value ? value : <em className="field-placeholder">{placeholder}</em>}
    </span>
  )
}
