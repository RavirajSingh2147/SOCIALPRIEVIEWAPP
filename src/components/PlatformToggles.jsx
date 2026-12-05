import React from 'react'
import { Moon, Sun, Download } from 'lucide-react'
import { PLATFORMS } from '../data/platforms.js'

export default function PlatformToggles({ enabled, toggle, dark, setDark, onExportAll, exporting }) {
  return (
    <div className="flex flex-col gap-3 mb-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => {
            const active = enabled.has(p.key)
            return (
              <button
                key={p.key}
                onClick={() => toggle(p.key)}
                className={`text-[12.5px] font-medium px-3 py-1.5 rounded-full border transition-colors focus-ring ${
                  active
                    ? 'bg-lens-500/15 border-lens-400 text-white'
                    : 'border-ink-700 text-haze-400 hover:border-ink-600'
                }`}
              >
                <span className="inline-block w-1.5 h-1.5 rounded-full mr-1.5" style={{ background: active ? p.accent : '#3A4256' }} />
                {p.label}
              </button>
            )
          })}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setDark(d => !d)}
            className="flex items-center gap-1.5 text-[12.5px] font-medium px-3 py-1.5 rounded-full border border-ink-700 text-haze-300 hover:border-ink-600 focus-ring"
          >
            {dark ? <Sun size={13} /> : <Moon size={13} />}
            {dark ? 'Light preview' : 'Dark preview'}
          </button>
          <button
            onClick={onExportAll}
            disabled={exporting}
            className="flex items-center gap-1.5 text-[12.5px] font-semibold px-3.5 py-1.5 rounded-full bg-lens-500 hover:bg-lens-400 disabled:opacity-50 focus-ring"
          >
            <Download size={13} /> {exporting ? 'Exporting…' : 'Export all'}
          </button>
        </div>
      </div>
    </div>
  )
}
