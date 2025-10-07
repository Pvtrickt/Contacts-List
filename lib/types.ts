export interface Contact {
  id: string
  name: string
  email?: string
  phone?: string
  role?: string
  location?: string
  avatar?: string
  username?: string
  website?: string
  company?: {
    name: string
    catchPhrase: string
    bs: string
  }
  address?: {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: {
      lat: string
      lng: string
    }
  }
}
