import React from 'react'
import { Download } from 'lucide-react'

export default function Frame({ platform, dark, onExport, exportRef, children }) {
  const isBrowser = platform.frame === 'browser'
  return (
    <div className="overflow-hidden bg-transparent">
      <div className="flex items-center justify-between px-1 pb-2">
        <div className="flex items-center gap-2">
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: platform.accent }}
          />
          <span className="text-[13px] font-bold uppercase tracking-[0.08em] text-slate-700 font-display">{platform.label}</span>
        </div>
        <button
          onClick={onExport}
          className="rounded-md p-1 text-slate-400 hover:bg-white hover:text-slate-950 transition-colors focus-ring"
          title={`Export ${platform.label} preview as PNG`}
          aria-label={`Export ${platform.label} preview`}
        >
          <Download size={15} />
        </button>
      </div>
      <div className={dark ? 'dark' : ''}>
        <div
          ref={exportRef}
          className={`${dark ? 'bg-[#101318] text-[#E7E9EF]' : 'bg-transparent text-slate-900'} ${isBrowser ? '' : 'flex justify-center py-4'}`}
        >
          {isBrowser ? (
            <div>
              {children}
            </div>
          ) : (
            <div className="w-[300px] rounded-[28px] overflow-hidden" style={{ boxShadow: dark ? 'none' : 'none' }}>
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
