export interface Person {
  name: string
  role: string
  location?: string
  timezone?: string
}

export interface Contact {
  email: string
  phone?: string
  linkedin?: string
  github?: string
  website?: string
}

export interface Education {
  institution: string
  degree: string
  field?: string
  startYear?: number
  endYear?: number
  gpa?: string
  notes?: string
}

export interface Expertise {
  label: string
  description: string
  icon?: string
}

export interface SkillGroup {
  category: string
  icon?: string
  skills: string[]
}

export interface Project {
  id?: string
  title: string
  role?: string
  stack?: string
  description: string
  impact?: string
  link?: string
  icon?: string
}

export interface Experience {
  id?: string
  title: string
  company: string
  location?: string
  startDate: string
  endDate?: string | 'present'
  highlights: string[]
}

export interface Language {
  name: string
  level: string
}

export interface CV {
  person: Person
  contact: Contact
  summary?: string
  bio?: string[]
  education: Education[]
  certifications: string[]
  expertise: Expertise[]
  skillGroups: SkillGroup[]
  projects: Project[]
  experience: Experience[]
  languages?: Language[]
  interests?: string[]
}

export interface NavLink {
  label: string
  href: string
}
