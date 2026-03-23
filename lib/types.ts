export interface Project {
  id: string
  client: string
  title: string
  slug: string
  category: 'brand' | 'narrative' | 'original'
  thumbnailUrl: string
  description: string
  year: string
  tag: string
}

export interface NavLink {
  label: string
  href: string
}
