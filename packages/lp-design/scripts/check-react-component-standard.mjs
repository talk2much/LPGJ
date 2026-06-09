#!/usr/bin/env node

import { readFile, readdir } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const CHINESE_TEXT = /[\u3400-\u9fff]/
const MAX_COMPONENT_FILE_LINES = 200

const DEFAULT_SOURCE_DIRS = ['src/base', 'src/business', 'src/templates']

function isCheckableComponentFile(filePath) {
  return (
    ['.ts', '.tsx'].includes(extname(filePath)) &&
    !filePath.endsWith('.d.ts') &&
    !filePath.endsWith('.test.tsx') &&
    !filePath.endsWith('.test.ts') &&
    !filePath.endsWith('.stories.tsx') &&
    !filePath.endsWith('.stories.ts')
  )
}

async function collectFiles(dirPath) {
  const entries = await readdir(dirPath, { withFileTypes: true })
  const files = await Promise.all(
    entries.map((entry) => {
      const entryPath = join(dirPath, entry.name)

      if (entry.isDirectory()) {
        return collectFiles(entryPath)
      }

      return isCheckableComponentFile(entryPath) ? [entryPath] : []
    }),
  )

  return files.flat()
}

async function discoverComponentFiles(rootDir) {
  const files = await Promise.all(
    DEFAULT_SOURCE_DIRS.map(async (sourceDir) => {
      try {
        return await collectFiles(join(rootDir, sourceDir))
      } catch {
        return []
      }
    }),
  )

  return files.flat().sort()
}

function hasChineseTsDocBefore(lines, lineIndex) {
  let cursor = lineIndex - 1

  while (cursor >= 0 && lines[cursor]?.trim() === '') {
    cursor -= 1
  }

  if (!lines[cursor]?.trim().endsWith('*/')) {
    return false
  }

  const block = []
  while (cursor >= 0) {
    block.unshift(lines[cursor])

    if (lines[cursor]?.includes('/**')) {
      break
    }

    cursor -= 1
  }

  return block[0]?.includes('/**') && CHINESE_TEXT.test(block.join('\n'))
}

function findDeclarationLine(lines, name) {
  const declarationPatterns = [
    new RegExp(`^(?:export\\s+)?function\\s+${name}\\b`),
    new RegExp(`^(?:export\\s+)?const\\s+${name}\\b`),
    new RegExp(`^(?:export\\s+)?class\\s+${name}\\b`),
  ]

  return lines.findIndex((line) => {
    const trimmed = line.trim()
    return declarationPatterns.some((pattern) => pattern.test(trimmed))
  })
}

function collectExportedNames(source) {
  const names = new Set()

  for (const match of source.matchAll(
    /export\s+(?:function|const|class)\s+([A-Z][A-Za-z0-9]*)\b/g,
  )) {
    names.add(match[1])
  }

  for (const match of source.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const rawPart of match[1].split(',')) {
      const [rawName] = rawPart.trim().split(/\s+as\s+/)
      const name = rawName?.trim()

      if (/^[A-Z][A-Za-z0-9]*$/.test(name)) {
        names.add(name)
      }
    }
  }

  return [...names].sort()
}

function collectExportedPropTypeNames(source) {
  const names = new Set()

  for (const match of source.matchAll(/export\s+type\s+([A-Z][A-Za-z0-9]*Props)\b/g)) {
    names.add(match[1])
  }

  for (const match of source.matchAll(/export\s+type\s*\{([^}]+)\}/g)) {
    for (const rawPart of match[1].split(',')) {
      const [rawName] = rawPart.trim().split(/\s+as\s+/)
      const name = rawName?.trim()

      if (/^[A-Z][A-Za-z0-9]*Props$/.test(name)) {
        names.add(name)
      }
    }
  }

  return [...names].sort()
}

function findMatchingBrace(source, openIndex) {
  let depth = 0

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index]

    if (char === '{') {
      depth += 1
    } else if (char === '}') {
      depth -= 1

      if (depth === 0) {
        return index
      }
    }
  }

  return -1
}

function collectTypeObjectRanges(source, typeName) {
  const ranges = []
  const lines = source.split('\n')

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    if (!new RegExp(`^\\s*type\\s+${typeName}\\s*=`).test(lines[lineIndex])) {
      continue
    }

    let endLineIndex = lines.length

    for (let cursor = lineIndex + 1; cursor < lines.length; cursor += 1) {
      if (/^(type|function|const|class|export|import)\b/.test(lines[cursor])) {
        endLineIndex = cursor
        break
      }
    }

    const declaration = lines.slice(lineIndex, endLineIndex).join('\n')
    const declarationOffset = lines.slice(0, lineIndex).join('\n').length + (lineIndex > 0 ? 1 : 0)
    const declarationEnd = declarationOffset + declaration.length

    for (let index = 0; index < declaration.length; index += 1) {
      if (declaration[index] !== '{') continue

      const openIndex = declarationOffset + index
      const closeIndex = findMatchingBrace(source, openIndex)

      if (closeIndex > -1 && closeIndex < declarationEnd) {
        ranges.push({
          body: source.slice(openIndex + 1, closeIndex),
          lineOffset: source.slice(0, openIndex).split('\n').length,
          startIndex: openIndex + 1,
        })
        index = closeIndex - declarationOffset
      }
    }
  }

  return ranges
}

function collectPropFields(range) {
  const lines = range.body.split('\n')
  const fields = []

  for (let index = 0; index < lines.length; index += 1) {
    const trimmed = lines[index].trim()

    if (
      !trimmed ||
      trimmed.startsWith('*') ||
      trimmed.startsWith('/**') ||
      trimmed.startsWith('*/') ||
      trimmed.startsWith('//')
    ) {
      continue
    }

    const match = trimmed.match(/^([A-Za-z_$][A-Za-z0-9_$]*)\??\s*:/)

    if (match) {
      fields.push({
        lineIndex: index,
        lineNumber: range.lineOffset + index + 1,
        name: match[1],
      })
    }
  }

  return { fields, lines }
}

function hasSizeException(source) {
  return /@component-size-exception/.test(source) && CHINESE_TEXT.test(source)
}

async function checkFile(filePath, rootDir) {
  const source = await readFile(filePath, 'utf8')
  const lines = source.split('\n')
  const violations = []
  const displayPath = relative(rootDir, filePath) || filePath

  if (lines.length > MAX_COMPONENT_FILE_LINES && !hasSizeException(source)) {
    violations.push({
      code: 'component-file-too-large',
      filePath,
      line: 1,
      message: `${displayPath} 超过 ${MAX_COMPONENT_FILE_LINES} 行，需要拆分或添加 @component-size-exception 中文说明。`,
    })
  }

  for (const name of collectExportedNames(source)) {
    const lineIndex = findDeclarationLine(lines, name)

    if (lineIndex === -1) continue

    if (!hasChineseTsDocBefore(lines, lineIndex)) {
      violations.push({
        code: 'missing-component-summary',
        filePath,
        line: lineIndex + 1,
        name,
        message: `${displayPath}:${lineIndex + 1} 导出组件 ${name} 缺少中文 TSDoc 简介。`,
      })
    }
  }

  for (const typeName of collectExportedPropTypeNames(source)) {
    const ranges = collectTypeObjectRanges(source, typeName)

    for (const range of ranges) {
      const { fields, lines: rangeLines } = collectPropFields(range)

      for (const field of fields) {
        if (!hasChineseTsDocBefore(rangeLines, field.lineIndex)) {
          violations.push({
            code: 'missing-prop-comment',
            filePath,
            line: field.lineNumber,
            name: `${typeName}.${field.name}`,
            message: `${displayPath}:${field.lineNumber} Props 字段 ${typeName}.${field.name} 缺少中文 TSDoc 注释。`,
          })
        }
      }
    }
  }

  return violations
}

export async function checkReactComponentStandard(options = {}) {
  const rootDir = options.rootDir ?? process.cwd()
  const files = options.files ?? (await discoverComponentFiles(rootDir))
  const violations = (
    await Promise.all(files.map((filePath) => checkFile(filePath, rootDir)))
  ).flat()

  return { files, violations }
}

async function runCli() {
  const packageRoot = join(fileURLToPath(new URL('..', import.meta.url)))
  const result = await checkReactComponentStandard({ rootDir: packageRoot })

  if (result.violations.length === 0) {
    console.log(`React component standard check passed (${result.files.length} files).`)
    return
  }

  console.error(`React component standard check failed (${result.violations.length} issues):`)
  for (const violation of result.violations) {
    console.error(`- ${violation.message}`)
  }

  process.exitCode = 1
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runCli()
}
