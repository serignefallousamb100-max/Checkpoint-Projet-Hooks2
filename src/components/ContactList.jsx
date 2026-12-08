import ContactCard from './ContactCard.jsx'
import Icon from './Icon.jsx'

export default function ContactList({ contacts, onEdit, onDelete, hasSearch }) {
  if (contacts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">
          <Icon name={hasSearch ? 'search' : 'plus'} size={25} />
        </div>
        <h3>{hasSearch ? 'Aucun résultat' : 'Votre carnet est encore vide'}</h3>
        <p>
          {hasSearch
            ? 'Essayez un autre nom ou modifiez votre recherche.'
            : 'Ajoutez votre premier contact pour le retrouver facilement ici.'}
        </p>
      </div>
    )
  }

  return (
    <div className="contact-grid">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
