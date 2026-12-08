import { useEffect, useState } from 'react'
import ContactForm from './components/ContactForm.jsx'
import ContactList from './components/ContactList.jsx'
import Icon from './components/Icon.jsx'
import SearchBar from './components/SearchBar.jsx'
import './App.css'

const STORAGE_KEY = 'carnet-contacts'

function loadContacts() {
  try {
    const savedContacts = window.localStorage.getItem(STORAGE_KEY)
    if (!savedContacts) return []

    const parsedContacts = JSON.parse(savedContacts)
    if (!Array.isArray(parsedContacts)) {
      throw new Error('Les données enregistrées ne sont pas une liste de contacts.')
    }

    return parsedContacts.filter(
      (contact) =>
        contact &&
        (typeof contact.id === 'string' || typeof contact.id === 'number') &&
        typeof contact.fullName === 'string' &&
        typeof contact.email === 'string' &&
        typeof contact.phoneNumber === 'string' &&
        typeof contact.image === 'string',
    )
  } catch (error) {
    console.error('Impossible de charger les contacts depuis le stockage local.', error)
    return []
  }
}

function createContactId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function App() {
  const [contacts, setContacts] = useState(loadContacts)
  const [search, setSearch] = useState('')
  const [sortOrder, setSortOrder] = useState('asc')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts))
    } catch (error) {
      console.error('Impossible d’enregistrer les contacts dans le stockage local.', error)
    }
  }, [contacts])

  function openForm(contact = null) {
    setEditingContact(contact)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingContact(null)
  }

  function saveContact(contactData) {
    if (editingContact) {
      setContacts((currentContacts) =>
        currentContacts.map((contact) =>
          contact.id === editingContact.id ? { ...contactData, id: contact.id } : contact,
        ),
      )
    } else {
      setContacts((currentContacts) => [
        ...currentContacts,
        { ...contactData, id: createContactId() },
      ])
    }
    closeForm()
  }

  function deleteContact(contactId) {
    setContacts((currentContacts) =>
      currentContacts.filter((contact) => contact.id !== contactId),
    )
  }

  const visibleContacts = contacts
    .filter((contact) =>
      contact.fullName.toLocaleLowerCase('fr').includes(search.trim().toLocaleLowerCase('fr')),
    )
    .sort((first, second) => {
      const comparison = first.fullName.localeCompare(second.fullName, 'fr', {
        sensitivity: 'base',
      })
      return sortOrder === 'asc' ? comparison : -comparison
    })

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Carnet, accueil">
          <span className="brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span>
            Carnet<span className="brand-period">.</span>
          </span>
        </a>
        <span className="topbar-caption">VOTRE CARNET D’ADRESSES</span>
      </header>

      <section className="page-intro">
        <div className="page-intro__copy">
          <p className="eyebrow">SIMPLE. PERSONNEL. À VOUS.</p>
          <h1>
            Tous vos contacts,
            <br />
            <span>au même endroit.</span>
          </h1>
          <p className="intro-description">
            Gardez les personnes importantes à portée de main.
          </p>
        </div>
        <div className="intro-decoration" aria-hidden="true">
          <span className="decoration-circle decoration-circle--one" />
          <span className="decoration-circle decoration-circle--two" />
          <span className="decoration-dot">✳</span>
          <span className="decoration-label">Yako fa am</span>
        </div>
      </section>

      <section className="contacts-section" aria-labelledby="contacts-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">VOTRE RÉSEAU</p>
            <h2 id="contacts-title">
              Mes contacts <span className="contact-count">{contacts.length}</span>
            </h2>
          </div>
          <button
            className="button button--primary add-button"
            type="button"
            onClick={() => openForm()}
          >
            <Icon name="plus" size={19} />
            <span>Ajouter un contact</span>
          </button>
        </div>

        <SearchBar
          search={search}
          onSearchChange={setSearch}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />

        <ContactList
          contacts={visibleContacts}
          onEdit={openForm}
          onDelete={deleteContact}
          hasSearch={Boolean(search.trim())}
        />
      </section>

      <footer className="page-footer">
        <span>Fait avec soin, gardé rien que pour vous.</span>
        <span>Vos contacts restent sur cet appareil.</span>
      </footer>

      {isFormOpen && (
        <ContactForm
          key={editingContact?.id ?? 'new-contact'}
          contact={editingContact}
          onSubmit={saveContact}
          onCancel={closeForm}
        />
      )}
    </main>
  )
}

export default App;
