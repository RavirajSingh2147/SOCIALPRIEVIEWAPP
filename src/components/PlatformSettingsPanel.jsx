import React, { useRef } from 'react'
import { ImagePlus, Upload, X } from 'lucide-react'
import { clampCount, fileToDataUrl, uid } from '../utils.js'
import ReorderableGrid from './ReorderableGrid.jsx'

const inputClass =
  'w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-[13px] text-slate-950 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:bg-white'

export default function PlatformSettingsPanel({ platform, overrides = {}, onChange, onClose }) {
  const profileInputRef = useRef(null)

  function set(key, value) {
    onChange({ ...overrides, [key]: value })
  }

  async function uploadProfilePicture(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    set('profilePic', dataUrl)
    e.target.value = ''
  }

  function updateHighlight(id, label) {
    const highlights = overrides.highlights || []
    set('highlights', highlights.map(h => (h.id === id ? { ...h, label } : h)))
  }

  async function uploadHighlightCover(id, e) {
    const file = e.target.files?.[0]
    if (!file) return
    const dataUrl = await fileToDataUrl(file)
    const highlights = overrides.highlights || []
    set('highlights', highlights.map(h => (h.id === id ? { ...h, src: dataUrl } : h)))
    e.target.value = ''
  }

  function addHighlight() {
    const highlights = overrides.highlights || []
    if (highlights.length >= 8) return
    set('highlights', [...highlights, { id: uid(), label: `Highlight ${highlights.length + 1}` }])
  }

  function removeHighlight(id) {
    set('highlights', (overrides.highlights || []).filter(h => h.id !== id))
  }

  const bioLimit = platform.bioLimit || 150
  const nameLimit = platform.nameLimit || 30
  const bioCount = clampCount(overrides.bio || '', bioLimit)
  const nameCount = clampCount(overrides.name || '', nameLimit)
  const isInstagram = platform.key === 'instagram'

  return (
    <aside className="hidden lg:block w-[340px] shrink-0 border-l border-slate-200 bg-white text-slate-900 sticky top-0 h-screen overflow-y-auto">
      <div className="border-b border-slate-200 bg-slate-50 p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-blue-600">Channel override</p>
            <h2 className="mt-1 text-[16px] font-bold text-slate-950">{platform.label}</h2>
            <p className="mt-1 text-[11px] text-slate-500">Preview-only changes for this channel.</p>
          </div>
          <button onClick={onClose} className="rounded-md p-1 text-slate-500 hover:bg-white hover:text-slate-900 focus-ring" aria-label="Close platform settings">
            <X size={16} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Override Name" count={nameCount}>
            <input className={inputClass} value={overrides.name || ''} onChange={e => set('name', e.target.value)} placeholder="Optional override" />
          </Field>
          <Field label="Override Username">
            <input className={inputClass} value={overrides.username || ''} onChange={e => set('username', e.target.value.replace(/\s/g, ''))} placeholder="Optional override" />
          </Field>
        </div>

        <Field label="Override Website">
          <input className={inputClass} value={overrides.website || ''} onChange={e => set('website', e.target.value)} placeholder="Optional override" />
        </Field>

        <Field label="Override Bio" count={bioCount}>
          <textarea
            className={`${inputClass} min-h-[76px] resize-none`}
            value={overrides.bio || ''}
            onChange={e => set('bio', e.target.value)}
            placeholder="Optional override"
          />
        </Field>

        <button
          onClick={() => profileInputRef.current?.click()}
          className="mt-1 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-3 py-2.5 text-[12px] font-bold text-white hover:bg-blue-700 focus-ring"
        >
          <Upload size={14} /> Override Profile Picture
        </button>
        <input ref={profileInputRef} type="file" accept="image/*" className="hidden" onChange={uploadProfilePicture} />
      </div>

      {isInstagram && (
        <>
          <section className="border-b border-slate-200 p-5">
            <h3 className="mb-3 text-[14px] font-bold text-slate-950">Highlights Planner</h3>
            <button
              onClick={addHighlight}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-3 py-2.5 text-[12px] font-bold text-white hover:bg-blue-700 focus-ring"
            >
              <Upload size={14} /> Upload Highlights
            </button>
            <div className="space-y-2">
              {(overrides.highlights || []).map(h => (
                <div key={h.id} className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 p-2">
                  <label className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white focus-ring">
                    {h.src ? (
                      <img src={h.src} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <ImagePlus size={16} className="text-slate-400" />
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={e => uploadHighlightCover(h.id, e)} />
                  </label>
                  <input
                    className={inputClass}
                    value={h.label}
                    onChange={e => updateHighlight(h.id, e.target.value)}
                    placeholder="Highlight name"
                  />
                  <button onClick={() => removeHighlight(h.id)} className="rounded px-2 text-[12px] text-slate-400 hover:text-red-500 focus-ring">
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="p-5">
            <h3 className="mb-3 text-[14px] font-bold text-slate-950">Feed Planner</h3>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3">
              <ReorderableGrid items={overrides.feed || []} onChange={items => set('feed', items)} max={9} />
            </div>
          </section>
        </>
      )}
    </aside>
  )
}

function Field({ label, children, count }) {
  return (
    <div className="mb-3">
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{label}</label>
        {count && <span className={`text-[11px] ${count.over ? 'text-red-500' : 'text-slate-500'}`}>{count.len} / {count.limit}</span>}
      </div>
      {children}
    </div>
  )
}
