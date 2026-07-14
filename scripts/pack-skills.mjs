import {
  mkdirSync,
  readdirSync,
  statSync,
  rmSync,
  existsSync,
  cpSync,
  writeFileSync,
  unlinkSync,
} from 'node:fs'
import { join, dirname, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { spawnSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const skillsSrc = join(root, 'content', 'skills')
const zipDir = join(root, 'public', 'downloads', 'skills')
const previewDir = join(root, 'public', 'skills')
const allZip = join(root, 'public', 'downloads', 'skills-all.zip')
const manifestPath = join(root, 'public', 'skills', 'manifest.json')

mkdirSync(zipDir, { recursive: true })
mkdirSync(previewDir, { recursive: true })

function compress(sourcePath, zipPath) {
  if (existsSync(zipPath)) rmSync(zipPath)
  const ps = `
    Compress-Archive -Path '${sourcePath.replace(/'/g, "''")}\\*' -DestinationPath '${zipPath.replace(/'/g, "''")}' -Force
  `
  const result = spawnSync('powershell', ['-NoProfile', '-Command', ps], {
    encoding: 'utf8',
  })
  if (result.status !== 0) {
    throw new Error(`Failed to zip ${sourcePath}: ${result.stderr || result.stdout}`)
  }
}

function listMarkdownFiles(dir) {
  const files = []
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      files.push(...listMarkdownFiles(full))
    } else if (extname(name).toLowerCase() === '.md') {
      files.push(full)
    }
  }
  return files
}

function syncPreviewMarkdown(skillId, skillPath) {
  const targetRoot = join(previewDir, skillId)
  if (existsSync(targetRoot)) rmSync(targetRoot, { recursive: true, force: true })
  mkdirSync(targetRoot, { recursive: true })

  const mdFiles = listMarkdownFiles(skillPath)
  const docs = []

  for (const file of mdFiles) {
    const rel = relative(skillPath, file).replace(/\\/g, '/')
    const dest = join(targetRoot, rel)
    mkdirSync(dirname(dest), { recursive: true })
    cpSync(file, dest)
    docs.push(rel)
  }

  docs.sort((a, b) => {
    if (a === 'SKILL.md') return -1
    if (b === 'SKILL.md') return 1
    return a.localeCompare(b)
  })

  return docs
}

const skills = readdirSync(skillsSrc).filter((name) =>
  statSync(join(skillsSrc, name)).isDirectory(),
)

/** @type {Record<string, string[]>} */
const manifest = {}

for (const name of skills) {
  const skillPath = join(skillsSrc, name)
  const zipPath = join(zipDir, `${name}.zip`)
  compress(skillPath, zipPath)
  manifest[name] = syncPreviewMarkdown(name, skillPath)
  console.log(`packed ${name}.zip + preview docs (${manifest[name].length})`)
}

if (existsSync(allZip)) unlinkSync(allZip)
const allPs = `
  Compress-Archive -Path '${skillsSrc.replace(/'/g, "''")}\\*' -DestinationPath '${allZip.replace(/'/g, "''")}' -Force
`
const allResult = spawnSync('powershell', ['-NoProfile', '-Command', allPs], {
  encoding: 'utf8',
})
if (allResult.status !== 0) {
  throw new Error(`Failed to zip all skills: ${allResult.stderr || allResult.stdout}`)
}

writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8')
console.log(`packed skills-all.zip (${skills.length} skills)`)
console.log(`wrote ${manifestPath}`)
