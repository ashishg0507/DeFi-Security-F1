/*
  Reads the most recent JSON report in contracts/reports and enforces:
  - score >= 95 OR grade === 'A+'
  - critical findings == 0
  - high findings == 0
  Adjust JSON parsing to match the actual report structure from SecureDApp.
*/

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const ROOT = process.cwd()
const reportsDir = join(ROOT, 'reports')

function getLatestReportPath() {
  const files = readdirSync(reportsDir)
    .filter(f => f.endsWith('.json'))
    .map(f => ({ f, t: f }))
    .sort((a, b) => a.t.localeCompare(b.t))
  if (files.length === 0) throw new Error('No audit JSON reports found in reports/.')
  return join(reportsDir, files[files.length - 1].f)
}

function parseAndEnforce(reportPath) {
  const raw = readFileSync(reportPath, 'utf8')
  const json = JSON.parse(raw)

  // Heuristics for fields – adjust to real schema
  const score = json.score ?? json.summary?.score ?? 0
  const grade = json.grade ?? json.summary?.grade ?? ''
  const critical = json.findings?.critical ?? json.summary?.critical ?? 0
  const high = json.findings?.high ?? json.summary?.high ?? 0

  console.log('📄 Report:', reportPath)
  console.log('   Score:', score, 'Grade:', grade, 'Critical:', critical, 'High:', high)

  const passScore = (typeof score === 'number' && score >= 95) || (typeof grade === 'string' && grade.toUpperCase() === 'A+')
  const passSeverities = (Number(critical) === 0) && (Number(high) === 0)

  if (!passScore || !passSeverities) {
    console.error('❌ Audit gate failed: Require score ≥ 95 (or A+) and 0 Critical/High.')
    process.exit(1)
  }

  console.log('✅ Audit gate passed (≥95/A+ and no Critical/High findings).')
}

try {
  const latest = getLatestReportPath()
  parseAndEnforce(latest)
} catch (err) {
  console.error('❌ audit_check error:', err.message)
  process.exit(1)
}


