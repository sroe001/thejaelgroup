export interface Hero {
  headline: string
  subheadline: string
  backgroundImage?: {
    asset: {
      _ref: string
    }
  }
}

export interface Service {
  _id: string
  title: string
  description: string
  longDescription?: string
  icon?: string
  slug: string
  order?: number
}

export interface TeamMember {
  _id: string
  name: string
  title: string
  bio: string
  photo?: {
    asset: {
      _ref: string
    }
  }
}

export interface Testimonial {
  _id: string
  name: string
  company?: string
  quote: string
  featured?: boolean
}

export interface Product {
  _id: string
  title: string
  description: string
  price?: number
  slug: string
  type: 'masterclass' | 'toolkit'
  image?: {
    asset: {
      _ref: string
    }
  }
}

export interface SiteConfig {
  title: string
  description: string
  contactEmail: string
  calendlyUrl: string
  socialLinks?: {
    linkedin?: string
    twitter?: string
  }
}