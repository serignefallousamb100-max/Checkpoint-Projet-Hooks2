import Icon from './Icon.jsx'

function getInitials(fullName) {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

export default function ContactCard({ contact, onEdit, onDelete }) {
  return (
    <article className="contact-card">
      <div className="contact-card__top">
        <div className="contact-avatar" aria-hidden="true">
          <span>{getInitials(contact.fullName)}</span>
          {contact.image && (
            <img
              src={contact.image}
              alt=""
              onError={(event) => {
                event.currentTarget.hidden = true
              }}
            />
          )}
        </div>
        <div className="contact-card__actions">
          <button
            className="icon-button"
            type="button"
            aria-label={`Modifier ${contact.fullName}`}
            onClick={() => onEdit(contact)}
          >
            <Icon name="edit" size={17} />
          </button>
          <button
            className="icon-button icon-button--delete"
            type="button"
            aria-label={`Supprimer ${contact.fullName}`}
            onClick={() => onDelete(contact.id)}
          >
            <Icon name="delete" size={17} />
          </button>
        </div>
      </div>
      <h3>{contact.fullName}</h3>
      <a className="contact-detail" href={`mailto:${contact.email}`}>
        <Icon name="mail" size={16} />
        <span>{contact.email}</span>
      </a>
      {contact.phoneNumber ? (
        <a className="contact-detail" href={`tel:${contact.phoneNumber}`}>
          <Icon name="phone" size={16} />
          <span>{contact.phoneNumber}</span>
        </a>
      ) : (
        <p className="contact-detail contact-detail--empty">
          <Icon name="phone" size={16} />
          <span>Pas de numéro renseigné</span>
        </p>
      )}
    </article>
  )
}
