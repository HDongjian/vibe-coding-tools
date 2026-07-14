import { ref } from 'vue'

type SkillManifest = Record<string, string[]>

const manifest = ref<SkillManifest | null>(null)
const loadingManifest = ref(false)
let manifestPromise: Promise<SkillManifest> | null = null

export async function loadSkillManifest() {
  if (manifest.value) return manifest.value
  if (manifestPromise) return manifestPromise

  loadingManifest.value = true
  manifestPromise = fetch('/skills/manifest.json')
    .then(async (res) => {
      if (!res.ok) throw new Error('无法加载 Skills 文档清单')
      const data = (await res.json()) as SkillManifest
      manifest.value = data
      return data
    })
    .finally(() => {
      loadingManifest.value = false
    })

  return manifestPromise
}

export function getSkillDocUrl(skillId: string, docPath: string) {
  return `/skills/${skillId}/${docPath.split('/').map(encodeURIComponent).join('/')}`
}

export async function fetchSkillMarkdown(skillId: string, docPath: string) {
  const res = await fetch(getSkillDocUrl(skillId, docPath))
  if (!res.ok) throw new Error(`无法加载文档：${docPath}`)
  return res.text()
}

export function useSkillManifest() {
  return { manifest, loadingManifest, loadSkillManifest }
}
