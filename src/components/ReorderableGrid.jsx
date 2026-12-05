import React, { useState } from 'react'
import { Plus, X, GripVertical } from 'lucide-react'
import { fileToDataUrl, uid } from '../utils.js'

export default function ReorderableGrid({ items, onChange, max = 9, label, withTitle }) {
  const [dragIndex, setDragIndex] = useState(null)

  async function addFiles(fileList) {
    const files = Array.from(fileList).slice(0, max - items.length)
    const added = await Promise.all(files.map(async f => ({ id: uid(), src: await fileToDataUrl(f), title: '' })))
    onChange([...items, ...added])
  }

  function remove(id) {
    onChange(items.filter(i => i.id !== id))
  }

  function updateTitle(id, title) {
    onChange(items.map(i => (i.id === id ? { ...i, title } : i)))
  }

  function handleDrop(index) {
    if (dragIndex === null || dragIndex === index) return
    const next = [...items]
    const [moved] = next.splice(dragIndex, 1)
    next.splice(index, 0, moved)
    onChange(next)
    setDragIndex(null)
  }

  return (
    <div>
      {label && <p className="text-[12px] text-slate-500 mb-2">{label} - drag to reorder</p>}
      <div className="grid grid-cols-3 gap-2">
        {items.map((item, i) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragIndex(i)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => handleDrop(i)}
            className="relative group aspect-square rounded-lg overflow-hidden border border-slate-200 cursor-grab active:cursor-grabbing"
          >
            <img src={item.src} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />
            <GripVertical size={14} className="absolute top-1 left-1 text-white opacity-0 group-hover:opacity-100" />
            <button
              onClick={() => remove(item.id)}
              className="absolute top-1 right-1 bg-black/60 rounded-full p-0.5 opacity-0 group-hover:opacity-100 focus-ring"
              aria-label="Remove"
            >
              <X size={12} className="text-white" />
            </button>
            {withTitle && (
              <input
                value={item.title}
                onChange={e => updateTitle(item.id, e.target.value)}
                placeholder="Title"
                className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[10px] px-1 py-0.5 outline-none"
              />
            )}
          </div>
        ))}
        {items.length < max && (
          <label className="aspect-square rounded-lg border border-dashed border-slate-300 bg-slate-50 flex items-center justify-center cursor-pointer hover:border-teal-400 focus-ring">
            <Plus size={16} className="text-slate-400" />
            <input type="file" accept="image/*" multiple className="hidden" onChange={e => addFiles(e.target.files)} />
          </label>
        )}
      </div>
    </div>
  )
}
