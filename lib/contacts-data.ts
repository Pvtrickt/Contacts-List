import type { Contact } from "./types"

export async function fetchContacts(): Promise<Contact[]> {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users")
    if (!response.ok) {
      throw new Error("Failed to fetch contacts")
    }
    const users = await response.json()

    // Transform API data to match our Contact interface
    return users.map((user: any) => ({
      id: user.id.toString(),
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.company?.name || "Employee",
      location: `${user.address?.city}, ${user.address?.zipcode}`,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`,
      username: user.username,
      website: user.website,
      company: user.company,
      address: user.address,
    }))
  } catch (error) {
    console.error("Error fetching contacts:", error)
    return []
  }
}
