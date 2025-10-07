"use client"

import { useContacts } from "@/components/contacts-provider"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"

export function ContactsSidebar() {
  const { contacts, isLoading, selectedContactId, setSelectedContactId } = useContacts()

  // Sort contacts alphabetically by name
  const sortedContacts = [...contacts].sort((a, b) => a.name.localeCompare(b.name))

  // Group contacts by first letter
  const groupedContacts = sortedContacts.reduce(
    (acc, contact) => {
      const firstLetter = contact.name[0].toUpperCase()
      if (!acc[firstLetter]) {
        acc[firstLetter] = []
      }
      acc[firstLetter].push(contact)
      return acc
    },
    {} as Record<string, typeof sortedContacts>,
  )

  const alphabeticalGroups = Object.keys(groupedContacts).sort()

  return (
    <aside className="hidden lg:block w-80 border-r border-border bg-muted/30">
      <div className="sticky top-0 h-screen">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">Contacts</h2>
          <p className="text-sm text-foreground mt-1">
            {sortedContacts.length} {sortedContacts.length === 1 ? "contact" : "contacts"}
          </p>
        </div>
        <ScrollArea className="h-[calc(100vh-5rem)]">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Spinner className="h-8 w-8" />
            </div>
          ) : (
            <div className="p-4">
              {alphabeticalGroups.map((letter) => (
                <div key={letter} className="mb-6">
                  <div className="sticky top-0 bg-muted/30 backdrop-blur-sm py-2 mb-2">
                    <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider">{letter}</h3>
                  </div>
                  <div className="space-y-1">
                    {groupedContacts[letter].map((contact) => {
                      const initials = contact.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .toUpperCase()
                        .slice(0, 2)

                      return (
                        <button
                          key={contact.id}
                          onClick={() => setSelectedContactId(contact.id)}
                          className={cn(
                            "w-full flex items-center gap-3 p-2 rounded-lg transition-colors text-left",
                            "hover:bg-accent/50",
                            selectedContactId === contact.id && "bg-accent",
                          )}
                        >
                          <Avatar className="h-10 w-10 border border-border">
                            <AvatarImage src={contact.avatar || "/placeholder.svg"} alt={contact.name} />
                            <AvatarFallback className="bg-muted text-xs font-medium text-foreground">
                              {initials}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{contact.name}</p>
                            {contact.role && <p className="text-xs text-foreground truncate">{contact.role}</p>}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </aside>
  )
}
