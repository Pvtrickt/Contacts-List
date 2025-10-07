"use client"

import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useContacts } from "@/components/contacts-provider"

export function ContactsHeader() {
  const { searchQuery, setSearchQuery } = useContacts()

  return (
    <header className="border-b border-border bg-background">
      <div className="container mx-auto px-4 py-6 md:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">Contacts</h1>
              <p className="mt-1 text-sm text-foreground">Manage and browse your contacts</p>
            </div>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: "#4355ab" }} />
            <Input
              type="search"
              placeholder="Search contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white border-[#4355ab] text-[#4355ab] placeholder:text-[#4355ab]/60"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
