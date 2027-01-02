import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'

const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5050'

export default function ApiStatus() {
  const [status, setStatus] = useState('Checking API…')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 4000)
    let current = true

    async function check() {
      try {
        const response = await fetch(apiUrl + '/api/health', { signal: controller.signal })
        if (!response.ok || (await response.json()).success !== true) throw new Error('API unavailable')
        if (current) setStatus('API online')
      } catch {
        if (current) setStatus('API unreachable')
      } finally {
        window.clearTimeout(timeout)
      }
    }
    void check()
    return () => {
      current = false
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [attempt])

  return (
    <div className="flex items-center gap-2">
      <span role="status">{status}</span>
      <button
        className="p-2 hover:text-white"
        aria-label="Check API again"
        title="Check API again"
        onClick={() => {
          setStatus('Checking API…')
          setAttempt(n => n + 1)
        }}
      >
        <RefreshCw size={15} />
      </button>
    </div>
  )
}
