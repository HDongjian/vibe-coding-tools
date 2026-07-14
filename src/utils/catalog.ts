import type { Prompt, SearchResult, Skill, Tool } from '@/types'
import toolsData from '@/data/tools.json'
import skillsData from '@/data/skills.json'
import promptsData from '@/data/prompts.json'

export const tools = toolsData as Tool[]
export const skills = skillsData as Skill[]
export const prompts = promptsData as Prompt[]

export function getTool(id: string) {
  return tools.find((item) => item.id === id)
}

export function getSkill(id: string) {
  return skills.find((item) => item.id === id)
}

export function getPrompt(id: string) {
  return prompts.find((item) => item.id === id)
}

export function searchAll(query: string): SearchResult[] {
  const q = query.trim().toLowerCase()
  if (!q) return []

  const match = (...parts: string[]) => parts.some((part) => part.toLowerCase().includes(q))

  const toolResults: SearchResult[] = tools
    .filter((item) =>
      match(item.name, item.description, item.category, item.tags.join(' '), item.pricing),
    )
    .map((item) => ({
      type: 'tool' as const,
      id: item.id,
      title: item.name,
      description: item.description,
      category: item.category,
      path: `/tools/${item.id}`,
    }))

  const skillResults: SearchResult[] = skills
    .filter((item) =>
      match(
        item.name,
        item.description,
        item.category,
        item.problem,
        item.usage,
        item.tier ?? '',
      ),
    )
    .map((item) => ({
      type: 'skill' as const,
      id: item.id,
      title: item.name,
      description: item.description,
      category: item.category,
      path: `/skills/${item.id}`,
    }))

  const promptResults: SearchResult[] = prompts
    .filter((item) =>
      match(item.title, item.content, item.category, item.tags.join(' ')),
    )
    .map((item) => ({
      type: 'prompt' as const,
      id: item.id,
      title: item.title,
      description: item.content.slice(0, 80).replace(/\n/g, ' ') + '…',
      category: item.category,
      path: `/prompts/${item.id}`,
    }))

  return [...toolResults, ...skillResults, ...promptResults]
}
