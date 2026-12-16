'use client'

import EditableField from './EditableField'
import PhotoField from './PhotoField'

export default function BannerPreview({ data, onChange, onPhotoUpload }) {
  return (
    <section className="banner-card">
      <PhotoField photo={data.photo} onUpload={onPhotoUpload} />

      <div className="banner-text">
        <EditableField
          className="banner-name"
          value={data.name}
          placeholder="Your Name"
          onChange={(v) => onChange('name', v)}
        />

        <EditableField
          className="banner-designation"
          value={data.designation}
          placeholder="Your Designation"
          onChange={(v) => onChange('designation', v)}
        />

        <div className="banner-company-row">
          <span className="company-label">Company:</span>
          <EditableField
            className="banner-company"
            value={data.companyName}
            placeholder="Company Name"
            onChange={(v) => onChange('companyName', v)}
          />
        </div>

        <EditableField
          className="banner-tagline"
          value={data.tagline}
          placeholder="Add a short tagline here"
          onChange={(v) => onChange('tagline', v)}
        />
      </div>
    </section>
  )
}
