import React from 'react'

export function Avatar({ src, size = 64, shape = 'circle', ring }) {
  const radius = shape === 'circle' ? '9999px' : '18%'
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        boxShadow: ring ? `0 0 0 3px ${ring}` : undefined,
        overflow: 'hidden',
        background: 'var(--avatar-placeholder, linear-gradient(135deg,#dfe3ec,#c7cddb))',
        flexShrink: 0
      }}
      className="flex items-center justify-center text-slate-400"
    >
      {src ? (
        <img src={src} alt="" className="w-full h-full object-cover" />
      ) : (
        <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="8" r="4" fill="#B9C0D1" />
          <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="#B9C0D1" />
        </svg>
      )}
    </div>
  )
}

export function CoverImage({ src, pos = { y: 50, zoom: 1 }, height = 120, radius = 0 }) {
  return (
    <div
      style={{
        height,
        borderRadius: radius,
        background: src
          ? `url(${src})`
          : 'var(--cover-placeholder, linear-gradient(120deg,#e9ecf3,#dadfec))',
        backgroundSize: src ? `${100 * pos.zoom}% auto` : 'cover',
        backgroundPosition: src ? `center ${pos.y}%` : 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%'
      }}
    />
  )
}

export function Stat({ value, label, vertical = false }) {
  return (
    <div className={vertical ? 'text-center' : 'flex items-center gap-1'}>
      <span className="font-semibold text-[13px] text-slate-900">{value}</span>
      <span className="text-[13px] text-slate-500">{label}</span>
    </div>
  )
}

export function Btn({ children, tone = 'primary', accent = '#111', small }) {
  const base = `inline-flex items-center justify-center rounded-md font-semibold ${small ? 'text-[12px] px-3 py-1' : 'text-[13px] px-4 py-1.5'}`
  if (tone === 'primary') {
    return <button className={base} style={{ background: accent, color: '#fff' }}>{children}</button>
  }
  return <button className={base} style={{ border: '1px solid #d7dae1', color: '#111' }}>{children}</button>
}

export function ClampText({ text, lines = 3, className = '' }) {
  return (
    <p
      className={`text-[13px] leading-snug text-slate-700 whitespace-pre-wrap ${className}`}
      style={{
        display: '-webkit-box',
        WebkitLineClamp: lines,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}
    >
      {text}
    </p>
  )
}

export function Placeholder({ className = '' }) {
  return (
    <div
      className={`w-full h-full flex items-center justify-center bg-slate-200 ${className}`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#9AA2B5" strokeWidth="1.6" />
        <circle cx="8.5" cy="10" r="1.5" fill="#9AA2B5" />
        <path d="M4 17l5-5 4 4 3-3 4 4" stroke="#9AA2B5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  )
}
