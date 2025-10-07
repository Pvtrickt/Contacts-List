"use client"

import { Mail, Phone, MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import type { Contact } from "@/lib/types"
import { useContacts } from "@/components/contacts-provider"

interface ContactCardProps {
  contact: Contact
}

export function ContactCard({ contact }: ContactCardProps) {
  const { setSelectedContactId } = useContacts()

  const initials = contact.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <Card
      className="group transition-all hover:shadow-md cursor-pointer"
      onClick={() => setSelectedContactId(contact.id)}
    >
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center">
          <Avatar className="h-20 w-20 border-2 border-border">
            <AvatarImage src={contact.avatar || "/placeholder.svg"} alt={contact.name} />
            <AvatarFallback className="bg-muted text-lg font-medium text-foreground">{initials}</AvatarFallback>
          </Avatar>

          <h3 className="mt-4 text-lg font-medium text-foreground">{contact.name}</h3>

          {contact.role && <p className="mt-1 text-sm text-foreground">{contact.role}</p>}

          <div className="mt-6 w-full space-y-3">
            {contact.email && (
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 flex-shrink-0 text-foreground" />
                <a
                  href={`mailto:${contact.email}`}
                  className="truncate text-foreground transition-colors hover:text-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.phone && (
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 flex-shrink-0 text-foreground" />
                <a
                  href={`tel:${contact.phone}`}
                  className="text-foreground transition-colors hover:text-primary"
                  onClick={(e) => e.stopPropagation()}
                >
                  {contact.phone}
                </a>
              </div>
            )}

            {contact.location && (
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="h-4 w-4 flex-shrink-0 text-foreground" />
                <span className="truncate text-foreground">{contact.location}</span>
              </div>
            )}
          </div>

          <div className="mt-6 flex w-full gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = `mailto:${contact.email}`
              }}
            >
              Email
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="flex-1 bg-transparent"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = `tel:${contact.phone}`
              }}
            >
              Call
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
