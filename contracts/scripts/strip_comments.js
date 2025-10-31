import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

function buildSingleFile(source, pragmaVersion = '0.8.20') {
  // Remove block comments first (/* ... */)
  let out = source.replace(/\/\*[\s\S]*?\*\//g, '')
  // Split, strip line comments, drop empty lines
  let lines = out.split(/\r?\n/)
  lines = lines
    .map((l) => l.replace(/\/\/.*$/, '').trimEnd())
    .filter((l) => l.trim().length > 0)
    // Remove any SPDX or pragma lines from the body
    .filter((l) => !/^\s*\/\/\s*SPDX-License-Identifier:/i.test(l))
    .filter((l) => !/^\s*pragma\s+solidity\b/i.test(l))

  const header = [`// SPDX-License-Identifier: MIT`, `pragma solidity ^${pragmaVersion};`]
  return header.join('\n') + '\n' + lines.join('\n') + '\n'
}

function main() {
  const input = process.argv[2]
  const output = process.argv[3]
  const pragmaVersion = process.argv[4] || '0.8.20'
  if (!input || !output) {
    console.error('Usage: node strip_comments.js <input.sol> <output.sol> [pragmaVersion]')
    process.exit(1)
  }
  const src = readFileSync(input, 'utf8')
  const out = buildSingleFile(src, pragmaVersion)
  mkdirSync(dirname(output), { recursive: true })
  writeFileSync(output, out, 'utf8')
  console.log('Wrote:', output)
}

main()


