export interface Tool {
  id: string
  name: string
  logo: string
  description: string
  category: string
  website: string
  install: string
  tags: string[]
  score: number
  scenarios: string[]
  tips: string[]
  pricing: string
}

export interface Skill {
  id: string
  name: string
  description: string
  install: string
  usage: string
  category: string
  problem: string
  scenarios: string[]
  bestPractices: string[]
}

export interface Prompt {
  id: string
  title: string
  content: string
  category: string
  tags: string[]
}

export type SearchResultType = 'tool' | 'skill' | 'prompt'

export interface SearchResult {
  type: SearchResultType
  id: string
  title: string
  description: string
  category: string
  path: string
}
