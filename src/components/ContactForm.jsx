import { useState } from 'react'

const emptyContact = {
  fullName: '',
  email: '',
  phoneNumber: '',
  image: '',
}

export default function ContactForm({ contact, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(() => contact ?? emptyContact)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const fullName = formData.fullName.trim()
    const email = formData.email.trim()

    if (!fullName || !email) {
      setError('Le nom complet et l’adresse e-mail sont obligatoires.')
      return
    }

    onSubmit({
      ...formData,
      fullName,
      email,
      phoneNumber: formData.phoneNumber.trim(),
      image: formData.image.trim(),
    })
  }

  return (
    <div className="modal-backdrop" onMouseDown={onCancel}>
      <section
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-form-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{contact ? 'METTRE À JOUR' : 'NOUVEAU CONTACT'}</p>
            <h2 id="contact-form-title">
              {contact ? 'Modifier le contact' : 'Ajouter un contact'}
            </h2>
          </div>
          <button
            className="modal-close"
            type="button"
            onClick={onCancel}
            aria-label="Fermer le formulaire"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <label className="form-field">
            <span>
              Nom complet <b>*</b>
            </span>
            <input
              autoFocus
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Ex. Camille Laurent"
              autoComplete="name"
              required
            />
          </label>
          <label className="form-field">
            <span>
              Adresse e-mail <b>*</b>
            </span>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="camille@exemple.fr"
              autoComplete="email"
              required
            />
          </label>
          <label className="form-field">
            <span>Numéro de téléphone</span>
            <input
              name="phoneNumber"
              type="tel"
              value={formData.phoneNumber}
              onChange={handleChange}
              placeholder="+33 6 12 34 56 78"
              autoComplete="tel"
            />
          </label>
          <label className="form-field">
            <span>Photo · URL</span>
            <input
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://exemple.fr/photo.jpg"
            />
          </label>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <div className="form-actions">
            <button className="button button--secondary" type="button" onClick={onCancel}>
              Annuler
            </button>
            <button className="button button--primary" type="submit">
              {contact ? 'Enregistrer' : 'Ajouter le contact'}
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
