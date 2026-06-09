import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = process.cwd()
const sourceRoot = path.join(root, '.codex', 'skills')

const providers = [
  {
    name: 'Claude Code',
    root: path.join(root, '.claude', 'skills'),
  },
  {
    name: 'Trae',
    root: path.join(root, '.trae', 'skills'),
  },
]

const frontmatterRe = /^---\n([\s\S]*?)\n---\n/

function readFrontmatter(markdown, skillName) {
  const match = markdown.match(frontmatterRe)

  if (!match) {
    throw new Error(`${skillName}: missing YAML frontmatter`)
  }

  const frontmatter = match[1]
  const nameMatch = frontmatter.match(/^name:\s*(.+)$/m)
  const descriptionMatch = frontmatter.match(/^description:\s*(.+)$/m)

  if (!nameMatch || !descriptionMatch) {
    throw new Error(`${skillName}: frontmatter must include name and description`)
  }

  return {
    name: nameMatch[1].trim(),
    description: descriptionMatch[1].trim(),
  }
}

function adapterMarkdown({ providerName, skillName, name, description }) {
  return `---
name: ${name}
description: ${description}
---

# ${skillName}｜${providerName} 适配器

本文件用于让 ${providerName} 在旅拍管家项目中发现并调用 \`${skillName}\`。

唯一事实源：\`.codex/skills/${skillName}/SKILL.md\`

## 使用规则

1. 触发本 Skill 后，先读取唯一事实源 \`.codex/skills/${skillName}/SKILL.md\`。
2. 按唯一事实源里的角色职责、开工规则、事实源、规范索引和输出要求执行。
3. 共用规则统一读取 \`docs/00-ai-context/mmw-shared-rules.md\`，不要在本适配器内复制或改写。
4. 如果需要修改 Skill 行为，只修改 \`.codex/skills/${skillName}/SKILL.md\`，再运行 \`node tools/sync-mmw-skill-adapters.mjs\` 同步适配器。
`
}

const entries = await readdir(sourceRoot, { withFileTypes: true })
const skillNames = entries
  .filter((entry) => entry.isDirectory() && entry.name.startsWith('mmw-'))
  .map((entry) => entry.name)
  .sort()

if (skillNames.length === 0) {
  throw new Error('No mmw-* skills found under .codex/skills')
}

for (const skillName of skillNames) {
  const sourceSkillPath = path.join(sourceRoot, skillName, 'SKILL.md')
  const sourceMarkdown = await readFile(sourceSkillPath, 'utf8')
  const { name, description } = readFrontmatter(sourceMarkdown, skillName)

  for (const provider of providers) {
    const targetDir = path.join(provider.root, skillName)
    const targetPath = path.join(targetDir, 'SKILL.md')

    await mkdir(targetDir, { recursive: true })
    await writeFile(
      targetPath,
      adapterMarkdown({
        providerName: provider.name,
        skillName,
        name,
        description,
      }),
      'utf8',
    )
  }
}

console.log(`Synced ${skillNames.length} mmw skill adapters to Claude Code and Trae.`)
