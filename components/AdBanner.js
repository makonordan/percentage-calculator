'use client'

import { useEffect } from 'react'

// format → approximate rendered height
const HEIGHT = {
  horizontal:  90,
  rectangle:  250,
  auto:        90,
}

export default function AdBanner({ slot, format = 'auto', className = '' }) {
  const isDev = process.env.NODE_ENV === 'development'
  const h = HEIGHT[format] ?? HEIGHT.auto

  useEffect(() => {
    if (isDev) return
    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (_) {}
  }, [])

  if (isDev) {
    return (
      <div
        className={`flex items-center justify-center text-xs text-gray-400 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 ${className}`}
        style={{ minHeight: h }}
        aria-hidden="true"
      >
        Advertisement · slot {slot} · {format}
      </div>
    )
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      {/* Replace ca-pub-XXXXXXXXXXXXXXXX with your AdSense publisher ID */}
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  )
}
