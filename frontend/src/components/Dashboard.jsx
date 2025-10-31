import { useEffect, useState } from 'react'
import axios from 'axios'
import MempoolMonitor from './MempoolMonitor'
import AttackList from './AttackList'
import SwapInterface from './SwapInterface'
import SimulationMode from './SimulationMode'

const Dashboard = () => {
  const [auditRunning, setAuditRunning] = useState(false)
  const [auditLog, setAuditLog] = useState('')
  const [latestReport, setLatestReport] = useState(null)
  const [iterations, setIterations] = useState(0)
  const [statusMsg, setStatusMsg] = useState('')
  const [beforeReport, setBeforeReport] = useState(null)
  const [afterReport, setAfterReport] = useState(null)
  const [beforeScore, setBeforeScore] = useState(null)
  const [afterScore, setAfterScore] = useState(null)
  const [attacks, setAttacks] = useState([])
  const [txForSim, setTxForSim] = useState(null)

  useEffect(() => {
    let mounted = true
    const fetchAttacks = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/attacks?limit=50')
        if (mounted) setAttacks(data.attacks || [])
      } catch {}
    }
    fetchAttacks()
    const interval = setInterval(fetchAttacks, 5000)
    return () => { mounted = false; clearInterval(interval) }
  }, [])

  const fetchScore = async (reportPath) => {
    try {
      const { data } = await axios.get(`http://localhost:5000/${reportPath}`)
      const score = data?.summary?.score ?? data?.score ?? null
      const grade = data?.summary?.grade ?? data?.grade ?? null
      return { score, grade }
    } catch (e) {
      return { score: null, grade: null }
    }
  }

  const runAudit = async () => {
    try {
      setAuditRunning(true)
      const { data } = await axios.post('http://localhost:5000/api/audit/run')
      setAuditLog((data.step1?.stdout || '') + (data.step2?.stderr ? `\n${data.step2.stderr}` : ''))
      setBeforeReport(null)
      setAfterReport(data.latestReport || null)
      setLatestReport(data.latestReport || null)
      if (data.latestReport) {
        const { score, grade } = await fetchScore(data.latestReport)
        setAfterScore(score)
        setStatusMsg(grade ? `Latest grade: ${grade}` : '')
      }
    } catch (e) {
      setAuditLog('Audit failed: ' + (e.response?.data?.error || e.message))
    } finally {
      setAuditRunning(false)
    }
  }

  const iterateFix = async () => {
    try {
      setAuditRunning(true)
      // Capture BEFORE
      if (latestReport) {
        setBeforeReport(latestReport)
        const { score } = await fetchScore(latestReport)
        setBeforeScore(score)
      } else {
        setBeforeReport(null)
        setBeforeScore(null)
      }

      const { data } = await axios.post('http://localhost:5000/api/audit/iterate-fix')
      if (data.done) {
        setStatusMsg(data.message || 'No more fixes to apply.')
      } else {
        if (data.applied) setIterations(data.iteration)
        if (data.latestReport) {
          setLatestReport(data.latestReport)
          setAfterReport(data.latestReport)
          const { score, grade } = await fetchScore(data.latestReport)
          setAfterScore(score)
          setStatusMsg(grade ? `New grade: ${grade}` : '')
        }
        setAuditLog(`Applied: ${data.applied || 'none'} | Iteration: ${data.iteration || '-'}\n`)
      }
    } catch (e) {
      setAuditLog('Fix iteration failed: ' + (e.response?.data?.error || e.message))
    } finally {
      setAuditRunning(false)
    }
  }

  const resetContract = async () => {
    try {
      setAuditRunning(true)
      const { data } = await axios.post('http://localhost:5000/api/audit/reset')
      setIterations(data.iteration || 0)
      setLatestReport(data.latestReport || null)
      setStatusMsg('Reset to base vulnerable contract.')
      setAuditLog('')
    } catch (e) {
      setAuditLog('Reset failed: ' + (e.response?.data?.error || e.message))
    } finally {
      setAuditRunning(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* F1 Sleek Audit Panel */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-f1-red bg-gradient-to-br from-black via-[#0b0b0b] to-[#1a0000]">
        <div className="absolute -top-20 -right-10 w-64 h-64 bg-f1-red/10 rounded-full blur-3xl"></div>
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl md:text-4xl font-f1 font-bold text-f1-red tracking-wide">F1 Audit Garage</h2>
            <div className="text-xs px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-lg font-f1 border border-yellow-500/40">Live</div>
          </div>
          <p className="text-gray-300/80 text-sm md:text-base mb-6">Analyze the vulnerable contract and apply sequential fixes. Track before/after reports and score improvements until ≥95/A+.</p>

          <div className="flex flex-wrap gap-3 mb-6">
            <button onClick={runAudit} disabled={auditRunning} className={`px-5 py-3 rounded-xl font-f1 text-sm md:text-base ${auditRunning ? 'bg-f1-gray cursor-not-allowed' : 'bg-f1-red hover:bg-red-700 glow-red'} transition-all`}>
              {auditRunning ? 'Running…' : 'Analyze Contract'}
            </button>
            <button onClick={iterateFix} disabled={auditRunning} className={`px-5 py-3 rounded-xl font-f1 text-sm md:text-base ${auditRunning ? 'bg-f1-gray cursor-not-allowed' : 'bg-f1-red hover:bg-red-700'} transition-all`}>
              {auditRunning ? 'Applying…' : 'Apply Next Fix + Re-Analyze'}
            </button>
            <button onClick={resetContract} disabled={auditRunning} className={`px-5 py-3 rounded-xl font-f1 text-sm md:text-base ${auditRunning ? 'bg-f1-gray cursor-not-allowed' : 'bg-f1-gray hover:bg-gray-600'} transition-all`}>
              Reset
            </button>
            <div className="px-4 py-2 rounded-lg font-f1 bg-f1-dark border border-f1-gray">Iterations: {iterations}</div>
          </div>

          {/* Before / After cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl border border-f1-gray/60 bg-f1-dark p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-f1 text-gray-300">Before</span>
                {beforeScore !== null && (
                  <span className="font-f1 text-yellow-400">Score: {beforeScore}</span>
                )}
              </div>
              {beforeReport ? (
                <a href={`http://localhost:5000/${beforeReport}`} target="_blank" rel="noreferrer" className="text-sm text-blue-400 underline">Open report</a>
              ) : (
                <div className="text-sm text-gray-500">Run a fix to populate a Before report.</div>
              )}
            </div>
            <div className="rounded-xl border border-f1-gray/60 bg-f1-dark p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-f1 text-gray-300">After</span>
                {afterScore !== null && (
                  <span className="font-f1 text-green-400">Score: {afterScore}</span>
                )}
              </div>
              {afterReport ? (
                <a href={`http://localhost:5000/${afterReport}`} target="_blank" rel="noreferrer" className="text-sm text-blue-400 underline">Open report</a>
              ) : (
                <div className="text-sm text-gray-500">Run Analyze to generate an After report.</div>
              )}
            </div>
          </div>

          {statusMsg && (
            <div className="text-xs text-yellow-400 mb-3">{statusMsg}</div>
          )}

          {auditLog && (
            <pre className="bg-black/60 border border-f1-gray rounded-lg p-3 text-xs overflow-auto max-h-56 whitespace-pre-wrap">{auditLog}</pre>
          )}
        </div>
      </div>

      {/* F1 Live Protection Pit Wall */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <MempoolMonitor />
          <SwapInterface onTransactionChange={setTxForSim} />
        </div>
        <div className="space-y-6">
          <AttackList attacks={attacks} />
          <SimulationMode transaction={txForSim || {}} onSimulate={() => {}} />
        </div>
      </div>
    </div>
  )
}

export default Dashboard

