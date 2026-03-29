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

  const appStoreButtons = [
    {
      icon: <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />,
      label: 'Download on the',
      store: 'App Store',
    },
    {
      icon: <path d="M3.18 23.76c.3.17.64.22.99.13l12.47-7.2-2.55-2.55-10.91 9.62zM20.7 9.75l-2.62-1.51-2.88 2.55 2.88 2.87 2.64-1.53a1.5 1.5 0 0 0 0-2.38zM2.14.46A1.49 1.49 0 0 0 1.5 1.7v20.59c0 .52.27.97.68 1.23l.09.05 11.54-11.54v-.27L2.23.41l-.09.05zM16.08 13.65l-2.98-2.98-11.96 6.9 14.94-3.92z" />,
      label: 'Get it on',
      store: 'Google Play',
    },
  ]

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-wrap gap-2 mb-2">
        <input
          ref={inputRef}
          type="email"
          placeholder="your@email.com"
          disabled={state === 'loading'}
          onChange={() => { if (state === 'error') setState('idle') }}
          className={`
            flex-1 min-w-[180px] h-11 px-3.5 text-sm rounded-lg border bg-white text-gray-900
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
        {appStoreButtons.map(({ icon, label, store }) => (
          <div key={store} className="relative flex items-center gap-3 h-11 px-4 bg-gray-100 border border-gray-200 rounded-lg opacity-60 select-none">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-600">
              {icon}
            </svg>
            <div>
              <p className="text-[10px] text-gray-500">{label}</p>
              <p className="text-[13px] font-medium text-gray-700">{store}</p>
            </div>
            <span className="absolute -top-2 -right-1 bg-brand-light text-brand-dark text-[9px] font-medium px-2 py-0.5 rounded-full">
              Soon
            </span>
          </div>
        ))}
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
