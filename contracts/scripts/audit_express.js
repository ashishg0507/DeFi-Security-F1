/*
  Mock SecureDApp Audit Express for demo:
  - Reads VulnerableSwap.sol
  - Heuristically detects common issues
  - Writes a JSON report compatible with audit_check.js
*/

import { mkdirSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const sourcePath = join(ROOT, 'contracts', 'VulnerableSwap.sol')
const reportsDir = join(ROOT, 'reports')
const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
const outputPath = join(reportsDir, `audit-${timestamp}.json`)

if (!existsSync(reportsDir)) {
  mkdirSync(reportsDir, { recursive: true })
}

console.log('🔎 Running Mock Audit...')
console.log('   Input:', sourcePath)
console.log('   Output:', outputPath)

const src = readFileSync(sourcePath, 'utf8')

// Heuristic checks
const hasOnlyOwnerOnChange = /function\s+changeOwner\s*\([^)]*\)\s*external\s+onlyOwner/.test(src)
const hasNonReentrant = /nonReentrant/.test(src) || /bool\s+private\s+locked/.test(src)
const hasMinOut = /minOut/.test(src) && /outB\s*>?=\s*minOut/.test(src)
const checksTransfers = /require\(ok,\s*"(tf fail|t fail|transfer|transferFrom)/.test(src)
const adminCallOnlyOwner = /function\s+adminCall[\s\S]*onlyOwner/.test(src) || /function\s+adminCall[\s\S]*require\(msg\.sender\s*==\s*owner\)/.test(src)

// Findings
let critical = 0
let high = 0
let medium = 0

if (!hasOnlyOwnerOnChange) critical += 1 // ownership takeover
if (!hasNonReentrant) high += 1
if (!adminCallOnlyOwner) high += 1
if (!hasMinOut) medium += 1
if (!checksTransfers) medium += 1

let score = 100 - (critical * 20) - (high * 10) - (medium * 5)
if (score < 0) score = 0
if (score > 100) score = 100

const grade = score >= 95 ? 'A+' : score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'D'

const report = {
  summary: {
    score,
    grade,
    critical,
    high,
    medium
  },
  findings: {
    critical,
    high,
    medium,
    details: [
      !hasOnlyOwnerOnChange ? { severity: 'critical', id: 'UNRESTRICTED_OWNER_CHANGE' } : null,
      !hasNonReentrant ? { severity: 'high', id: 'MISSING_REENTRANCY_GUARD' } : null,
      !adminCallOnlyOwner ? { severity: 'high', id: 'DANGEROUS_ADMIN_CALL' } : null,
      !hasMinOut ? { severity: 'medium', id: 'MISSING_SLIPPAGE_CHECK' } : null,
      !checksTransfers ? { severity: 'medium', id: 'UNSAFE_ERC20_TRANSFERS' } : null,
    ].filter(Boolean)
  },
  target: sourcePath,
  generatedAt: new Date().toISOString()
}

writeFileSync(outputPath, JSON.stringify(report, null, 2), 'utf8')
console.log('✅ Mock audit report written:', outputPath)


