"use client"

import { useContacts } from "@/components/contacts-provider"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Globe } from "lucide-react"

export function ContactDetailsModal() {
  const { contacts, selectedContactId, setSelectedContactId } = useContacts()

  const selectedContact = contacts.find((c) => c.id === selectedContactId)

  if (!selectedContact) return null

  const initials = selectedContact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Dialog open={!!selectedContactId} onOpenChange={(open) => !open && setSelectedContactId(null)}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="sr-only">Contact Details</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center text-center py-6">
          <Avatar className="h-24 w-24 border-2 border-border">
            <AvatarImage src={selectedContact.avatar || "/placeholder.svg"} alt={selectedContact.name} />
            <AvatarFallback className="bg-muted text-2xl font-medium">{initials}</AvatarFallback>
          </Avatar>

          <h2 className="mt-4 text-2xl font-semibold text-foreground">{selectedContact.name}</h2>

          {selectedContact.role && <p className="mt-1 text-sm text-muted-foreground">{selectedContact.role}</p>}

          <div className="mt-8 w-full space-y-4">
            {selectedContact.email && (
              <div className="flex items-start gap-3 text-left">
                <Mail className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                  <a
                    href={`mailto:${selectedContact.email}`}
                    className="text-sm text-foreground hover:underline break-all"
                  >
                    {selectedContact.email}
                  </a>
                </div>
              </div>
            )}

            {selectedContact.phone && (
              <div className="flex items-start gap-3 text-left">
                <Phone className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Phone</p>
                  <a href={`tel:${selectedContact.phone}`} className="text-sm text-foreground hover:underline">
                    {selectedContact.phone}
                  </a>
                </div>
              </div>
            )}

            {selectedContact.location && (
              <div className="flex items-start gap-3 text-left">
                <MapPin className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Location</p>
                  <p className="text-sm text-foreground">{selectedContact.location}</p>
                </div>
              </div>
            )}

            {selectedContact.website && (
              <div className="flex items-start gap-3 text-left">
                <Globe className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-0.5" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">Website</p>
                  <a
                    href={selectedContact.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground hover:underline break-all"
                  >
                    {selectedContact.website}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 flex w-full gap-3">
            <Button className="flex-1" onClick={() => (window.location.href = `mailto:${selectedContact.email}`)}>
              <Mail className="h-4 w-4 mr-2" />
              Email
            </Button>
            <Button
              variant="outline"
              className="flex-1 bg-transparent"
              onClick={() => (window.location.href = `tel:${selectedContact.phone}`)}
            >
              <Phone className="h-4 w-4 mr-2" />
              Call
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
