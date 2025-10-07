"use client"

import { ContactCard } from "@/components/contact-card"
import { useContacts } from "@/components/contacts-provider"
import { Spinner } from "@/components/ui/spinner"

export function ContactsList() {
  const { filteredContacts, isLoading } = useContacts()

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  if (filteredContacts.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-muted-foreground">No contacts found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filteredContacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  )
}
