import React, { useRef, useState } from 'react'
import { Camera, Download, ImagePlus, RotateCcw, Settings, Sparkles } from 'lucide-react'
import { fileToDataUrl, clampCount } from '../utils.js'
import CoverPositionModal from './CoverPositionModal.jsx'
import { PLATFORMS } from '../data/platforms.js'

function Field({ label, children, count }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label className="text-[11px] font-semibold text-slate-700">{label}</label>
        {count && <span className={`text-[10px] font-medium ${count.over ? 'text-red-500' : 'text-slate-400'}`}>{count.len}</span>}
      </div>
      {children}
    </div>
  )
}

const inputClass =
  'w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-[12px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white transition-colors'

export default function Sidebar({
  profile,
  setProfile,
  enabled,
  toggle,
  onOpenPlatformSettings,
  onReset,
  onExportAll,
  exporting
}) {
  const [showCoverModal, setShowCoverModal] = useState(false)
  const profileInputRef = useRef(null)
  const coverInputRef = useRef(null)

  async function handleUpload(e, key) {
    const file = e.target.files?.[0]
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    setProfile(p => ({ ...p, [key]: dataUrl }))
  }

  function set(key, value) {
    setProfile(p => ({ ...p, [key]: value }))
  }

  // tightest limits among enabled platforms, so the counter is always meaningful
  const activePlatforms = PLATFORMS.filter(p => enabled.has(p.key))
  const bioLimit = activePlatforms.length ? Math.min(...activePlatforms.map(p => p.bioLimit)) : 150
  const nameLimit = activePlatforms.length ? Math.min(...activePlatforms.map(p => p.nameLimit)) : 30

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-white text-slate-900">
      <div className="shrink-0 px-5 pb-3 pt-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-500 text-white shadow-sm">
            <Sparkles size={17} />
          </div>
          <div>
            <p className="font-display text-[15px] font-bold leading-tight text-teal-700">ProfileOps Studio</p>
            <p className="text-[10px] leading-tight text-slate-500">Preview workspace</p>
          </div>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden border-t border-slate-100">
        <div className="border-b border-slate-200 px-5 py-3">
          <h2 className="mb-2 font-display text-[13px] font-bold text-slate-950">Global Profile Settings</h2>

          <div className="mb-3 grid grid-cols-2 gap-2">
            <Field label="Name" count={clampCount(profile.name, nameLimit)}>
              <input className={inputClass} value={profile.name} onChange={e => set('name', e.target.value)} placeholder="Your name" />
            </Field>
            <Field label="Username">
              <input className={inputClass} value={profile.username} onChange={e => set('username', e.target.value.replace(/\s/g, ''))} placeholder="username" />
            </Field>
          </div>

          <div className="mb-3">
            <Field label="Website">
              <input className={inputClass} value={profile.website} onChange={e => set('website', e.target.value)} placeholder="yoursite.com" />
            </Field>
          </div>

          <div className="mb-3">
            <Field label="Bio" count={clampCount(profile.bio, bioLimit)}>
              <textarea
                className={`${inputClass} min-h-[58px] resize-none`}
                value={profile.bio}
                onChange={e => set('bio', e.target.value)}
                placeholder="Tell people about yourself"
              />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => profileInputRef.current?.click()}
              className="flex items-center justify-center gap-2 rounded-md bg-teal-500 px-3 py-2 text-[11px] font-bold text-white hover:bg-teal-600 focus-ring"
            >
              <Camera size={13} /> Profile Picture
            </button>
            <button
              onClick={() => (profile.coverPic ? setShowCoverModal(true) : coverInputRef.current?.click())}
              className="flex items-center justify-center gap-2 rounded-md bg-teal-500 px-3 py-2 text-[11px] font-bold text-white hover:bg-teal-600 focus-ring"
            >
              <ImagePlus size={13} /> {profile.coverPic ? 'Adjust Cover' : 'Cover Picture'}
            </button>
          </div>
          <input ref={profileInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleUpload(e, 'profilePic')} />
          <input ref={coverInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleUpload(e, 'coverPic')} />
        </div>

        <div className="px-5 py-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-[13px] font-bold text-slate-950">Which Platforms?</h2>
            <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{enabled.size} active</span>
          </div>
          <div className="space-y-0.5">
            {PLATFORMS.map(p => {
              const active = enabled.has(p.key)
              return (
                <button
                  key={p.key}
                  onClick={() => toggle(p.key)}
                  className={`w-full flex items-center justify-between rounded-md px-1.5 py-1.5 text-left text-[10px] font-semibold uppercase tracking-wide transition-colors focus-ring ${
                    active ? 'bg-blue-50 text-slate-950' : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={`relative h-3.5 w-6 rounded-full transition-colors ${active ? 'bg-teal-500' : 'bg-slate-200'}`}>
                      <span className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-transform ${active ? 'translate-x-3' : 'translate-x-0.5'}`} />
                    </span>
                    {p.label}
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={e => {
                      e.stopPropagation()
                      onOpenPlatformSettings?.(p.key)
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        e.stopPropagation()
                        onOpenPlatformSettings?.(p.key)
                      }
                    }}
                    className="rounded p-1 text-slate-500 hover:bg-white hover:text-teal-700 focus-ring"
                    aria-label={`Open ${p.label} settings`}
                  >
                    <Settings size={13} className={active ? 'text-slate-700' : 'text-slate-300'} />
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="shrink-0 border-t border-slate-200 bg-white px-5 py-3">
        <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 rounded-md border border-red-100 py-2 text-[11px] font-semibold text-red-600 hover:border-red-200 hover:text-red-700 focus-ring"
        >
          <RotateCcw size={14} /> Start Over
        </button>
        <button
          onClick={onExportAll}
          disabled={exporting}
          className="flex items-center justify-center gap-2 rounded-md bg-slate-950 py-2 text-[11px] font-semibold text-white hover:bg-slate-800 disabled:opacity-50 focus-ring"
        >
          <Download size={14} /> {exporting ? 'Exporting...' : 'Export All'}
        </button>
        </div>
      </div>

      {showCoverModal && (
        <CoverPositionModal
          coverPic={profile.coverPic}
          coverPos={profile.coverPos}
          onChange={pos => set('coverPos', pos)}
          onClose={() => setShowCoverModal(false)}
        />
      )}
    </div>
  )
}
