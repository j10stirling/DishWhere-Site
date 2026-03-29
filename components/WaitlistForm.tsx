'use client'

import { useState, useRef } from 'react'

type State = 'idle' | 'loading' | 'success' | 'error'

export default function WaitlistForm() {
  const [state, setState] = useState<State>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const email = inputRef.current?.value.trim() ?? ''

    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      setState('error')
      inputRef.current?.focus()
      return
    }

    setState('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()

      if (!res.ok) {
        setErrorMsg(data.error ?? 'Something went wrong.')
        setState('error')
      } else {
        setState('success')
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#993C1D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">You're on the list.</p>
          <p className="text-sm text-gray-500 mt-0.5">Check your inbox for a confirmation.</p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex gap-2 mb-2">
        <input
          ref={inputRef}
          type="email"
          placeholder="your@email.com"
          disabled={state === 'loading'}
          onChange={() => { if (state === 'error') setState('idle') }}
          className={`
            flex-1 h-11 px-3.5 text-sm rounded-lg border bg-white text-gray-900
            placeholder:text-gray-400 outline-none transition-all
            disabled:opacity-50 disabled:cursor-not-allowed
            ${state === 'error'
              ? 'border-red-400 focus:ring-2 focus:ring-red-100'
              : 'border-gray-200 focus:border-brand focus:ring-2 focus:ring-brand/10'
            }
          `}
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="h-11 px-5 bg-brand text-white text-sm font-medium rounded-lg whitespace-nowrap
            hover:bg-brand-dark transition-colors
            active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100"
        >
          {state === 'loading' ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
                <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              Joining...
            </span>
          ) : 'Join waitlist'}
        </button>
      </div>

      {state === 'error' && errorMsg && (
        <p className="text-xs text-red-500 mt-1">{errorMsg}</p>
      )}
      {state === 'idle' && (
        <p className="text-xs text-gray-400">No spam. One email when we launch.</p>
      )}
    </form>
  )
}
