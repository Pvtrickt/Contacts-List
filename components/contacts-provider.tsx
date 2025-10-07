"use client"

import { createContext, useContext, useState, useMemo, useEffect, type ReactNode } from "react"
import { fetchContacts } from "@/lib/contacts-data"
import type { Contact } from "@/lib/types"

interface ContactsContextType {
  contacts: Contact[]
  filteredContacts: Contact[]
  searchQuery: string
  setSearchQuery: (query: string) => void
  selectedContactId: string | null
  setSelectedContactId: (id: string | null) => void
  isLoading: boolean
}

const ContactsContext = createContext<ContactsContextType | undefined>(undefined)

export function ContactsProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedContactId, setSelectedContactId] = useState<string | null>(null)
  const [contacts, setContacts] = useState<Contact[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadContacts() {
      setIsLoading(true)
      const data = await fetchContacts()
      setContacts(data)
      setIsLoading(false)
    }
    loadContacts()
  }, [])

  const filteredContacts = useMemo(() => {
    if (!searchQuery.trim()) {
      return contacts
    }

    const query = searchQuery.toLowerCase()
    return contacts.filter(
      (contact) =>
        contact.name.toLowerCase().includes(query) ||
        contact.email?.toLowerCase().includes(query) ||
        contact.role?.toLowerCase().includes(query) ||
        contact.location?.toLowerCase().includes(query),
    )
  }, [searchQuery, contacts])

  return (
    <ContactsContext.Provider
      value={{
        contacts,
        filteredContacts,
        searchQuery,
        setSearchQuery,
        selectedContactId,
        setSelectedContactId,
        isLoading,
      }}
    >
      {children}
    </ContactsContext.Provider>
  )
}

export function useContacts() {
  const context = useContext(ContactsContext)
  if (!context) {
    throw new Error("useContacts must be used within ContactsProvider")
  }
  return context
}
