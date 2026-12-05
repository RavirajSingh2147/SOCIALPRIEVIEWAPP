import React from 'react'
import { X } from 'lucide-react'
import { CoverImage } from './ui.jsx'

export default function CoverPositionModal({ coverPic, coverPos, onChange, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-ink-900 border border-ink-700 rounded-2xl w-full max-w-md p-5"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-[15px]">Adjust cover position</h3>
          <button onClick={onClose} className="text-haze-400 hover:text-white focus-ring rounded" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="rounded-lg overflow-hidden mb-5">
          <CoverImage src={coverPic} pos={coverPos} height={140} />
        </div>
        <label className="block text-[13px] text-haze-300 mb-1.5">Vertical position</label>
        <input
          type="range"
          min="0"
          max="100"
          value={coverPos.y}
          onChange={e => onChange({ ...coverPos, y: Number(e.target.value) })}
          className="w-full accent-lens-400 mb-4"
        />
        <label className="block text-[13px] text-haze-300 mb-1.5">Zoom</label>
        <input
          type="range"
          min="100"
          max="200"
          value={coverPos.zoom * 100}
          onChange={e => onChange({ ...coverPos, zoom: Number(e.target.value) / 100 })}
          className="w-full accent-lens-400 mb-5"
        />
        <div className="flex gap-2">
          <button
            onClick={() => onChange({ y: 50, zoom: 1 })}
            className="flex-1 text-[13px] font-medium rounded-lg border border-ink-600 py-2 hover:bg-ink-800 focus-ring"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            className="flex-1 text-[13px] font-medium rounded-lg bg-lens-500 py-2 hover:bg-lens-400 focus-ring"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  )
}
