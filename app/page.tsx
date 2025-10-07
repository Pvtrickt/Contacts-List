import { ContactsHeader } from "@/components/contacts-header"
import { ContactsList } from "@/components/contacts-list"
import { ContactsProvider } from "@/components/contacts-provider"
import { ContactsSidebar } from "@/components/contacts-sidebar"
import { ContactDetailsModal } from "@/components/contact-details-modal"

export default function ContactsPage() {
  return (
    <ContactsProvider>
      <div className="min-h-screen bg-background">
        <ContactsHeader />
        <div className="flex">
          <ContactsSidebar />
          <main className="flex-1 container mx-auto px-4 py-8 md:px-6 lg:px-8">
            <ContactsList />
          </main>
        </div>
        <ContactDetailsModal />
      </div>
    </ContactsProvider>
  )
}
