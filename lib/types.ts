export interface NavLink {
  label: string
  href: string
}

export interface Service {
  title: string
  tagline: string
  description: string
  included: string[]
  icon: string
  href: string
}

export interface CaseStudy {
  id: string
  label: string
  headline: string
  result: string
  story: string
  tactics: string[]
  metrics: { value: string; label: string }[]
  unsplashId: string
}

export interface Pillar {
  title: string
  body: string
}

export interface SocialProofItem {
  stat: string
  label: string
}

export interface TeamMember {
  name: string
  role: string
  unsplashId: string
}

export interface Value {
  number: string
  title: string
  body: string
}
