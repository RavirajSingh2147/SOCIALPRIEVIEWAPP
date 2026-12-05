import React, { useEffect, useRef, useState, useCallback } from 'react'
import { toPng } from 'html-to-image'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'
import Sidebar from './components/Sidebar.jsx'
import Frame from './components/Frame.jsx'
import PlatformSettingsPanel from './components/PlatformSettingsPanel.jsx'
import { PREVIEW_COMPONENTS } from './components/previews.jsx'
import { PLATFORMS, DEFAULT_ENABLED } from './data/platforms.js'
import { loadState, saveState } from './utils.js'

const DEFAULT_PROFILE = {
  name: '',
  username: '',
  website: '',
  bio: '',
  profilePic: null,
  coverPic: null,
  coverPos: { y: 50, zoom: 1 },
  stats: { posts: '12', followers: '1.2K', following: '340', likes: '5.4K' },
  feed: [],
  highlights: [],
  featured: []
}

export default function App() {
  const saved = loadState()
  const [profile, setProfile] = useState(saved?.profile || DEFAULT_PROFILE)
  const [enabled, setEnabled] = useState(new Set(saved?.enabled || DEFAULT_ENABLED))
  const [platformOverrides, setPlatformOverrides] = useState(saved?.platformOverrides || {})
  const [selectedPlatformKey, setSelectedPlatformKey] = useState(null)
  const [exporting, setExporting] = useState(false)
  const [boardZoom, setBoardZoom] = useState(1)
  const refs = useRef({})
  const previewRefs = useRef({})
  const boardRef = useRef(null)
  const isPanningRef = useRef(false)
  const hasPannedRef = useRef(false)
  const panStartRef = useRef({ x: 0, y: 0, scrollLeft: 0, scrollTop: 0 })

  useEffect(() => {
    saveState({ profile, enabled: [...enabled], platformOverrides })
  }, [profile, enabled, platformOverrides])

  useEffect(() => {
    const board = boardRef.current
    if (!board) return

    function handleWheel(e) {
      e.preventDefault()
      const direction = e.deltaY > 0 ? -1 : 1
      setBoardZoom(z => {
        const next = z + direction * 0.05
        return Math.min(1.5, Math.max(0.5, Number(next.toFixed(2))))
      })
    }

    board.addEventListener('wheel', handleWheel, { passive: false })
    return () => board.removeEventListener('wheel', handleWheel)
  }, [])

  useEffect(() => {
    function handleMouseMove(e) {
      if (!isPanningRef.current) return
      const board = boardRef.current
      if (!board) return

      const dx = e.clientX - panStartRef.current.x
      const dy = e.clientY - panStartRef.current.y
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        hasPannedRef.current = true
      }
      board.scrollLeft = panStartRef.current.scrollLeft - dx
      board.scrollTop = panStartRef.current.scrollTop - dy
    }

    function stopPanning() {
      isPanningRef.current = false
      boardRef.current?.classList.remove('is-panning')
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', stopPanning)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', stopPanning)
    }
  }, [])

  useEffect(() => {
    if (!selectedPlatformKey || !enabled.has(selectedPlatformKey)) return
    const preview = previewRefs.current[selectedPlatformKey]
    if (!preview) return

    requestAnimationFrame(() => {
      preview.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center'
      })
    })
  }, [selectedPlatformKey, enabled])

  function toggle(key) {
    setEnabled(prev => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  function openPlatformSettings(key) {
    setEnabled(prev => {
      if (prev.has(key)) return prev
      return new Set([...prev, key])
    })
    setSelectedPlatformKey(key)
  }

  function reset() {
    if (!confirm('Clear all profile data and start over?')) return
    setProfile(DEFAULT_PROFILE)
    setEnabled(new Set(DEFAULT_ENABLED))
    setPlatformOverrides({})
    setSelectedPlatformKey(null)
  }

  const exportOne = useCallback(async key => {
    const node = refs.current[key]
    if (!node) return null
    const dataUrl = await toPng(node, { pixelRatio: 2 })
    return dataUrl
  }, [])

  async function handleExportOne(key, label) {
    const dataUrl = await exportOne(key)
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = `${label.toLowerCase().replace(/\s+/g, '-')}-preview.png`
    a.click()
  }

  async function handleExportAll() {
    setExporting(true)
    try {
      const zip = new JSZip()
      const active = PLATFORMS.filter(p => enabled.has(p.key))
      for (const p of active) {
        const dataUrl = await exportOne(p.key)
        if (dataUrl) {
          const base64 = dataUrl.split(',')[1]
          zip.file(`${p.key}-preview.png`, base64, { base64: true })
        }
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      saveAs(blob, 'previewmyprofile-export.zip')
    } finally {
      setExporting(false)
    }
  }

  const active = PLATFORMS.filter(p => enabled.has(p.key))
  const selectedPlatform = PLATFORMS.find(p => p.key === selectedPlatformKey && enabled.has(p.key))

  function updatePlatformOverride(key, nextOverride) {
    setPlatformOverrides(prev => ({ ...prev, [key]: nextOverride }))
  }

  function getPlatformProfile(key) {
    const override = platformOverrides[key] || {}
    return {
      ...profile,
      name: override.name?.trim() ? override.name : profile.name,
      username: override.username?.trim() ? override.username : profile.username,
      website: override.website?.trim() ? override.website : profile.website,
      bio: override.bio?.trim() ? override.bio : profile.bio,
      profilePic: override.profilePic || profile.profilePic,
      feed: override.feed?.length ? override.feed : profile.feed,
      highlights: override.highlights?.length ? override.highlights : profile.highlights,
      featured: override.featured?.length ? override.featured : profile.featured
    }
  }

  function zoomIn() {
    setBoardZoom(z => Math.min(1.5, Number((z + 0.1).toFixed(2))))
  }

  function zoomOut() {
    setBoardZoom(z => Math.max(0.5, Number((z - 0.1).toFixed(2))))
  }

  function resetZoom() {
    setBoardZoom(1)
  }

  function startBoardPan(e) {
    if (e.button !== 0) return
    if (e.target.closest('button, input, textarea, select, label, a')) return
    const board = boardRef.current
    if (!board) return

    isPanningRef.current = true
    hasPannedRef.current = false
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: board.scrollLeft,
      scrollTop: board.scrollTop
    }
    board.classList.add('is-panning')
  }

  return (
    <div className="min-h-screen bg-[#f4f7fb] text-slate-900">
      <main className="flex min-h-screen">
        <aside className="hidden lg:block w-[314px] shrink-0 border-r border-slate-200 bg-white overflow-hidden sticky top-0 h-screen">
          <Sidebar
            profile={profile}
            setProfile={setProfile}
            enabled={enabled}
            toggle={toggle}
            onOpenPlatformSettings={openPlatformSettings}
            onReset={reset}
            onExportAll={handleExportAll}
            exporting={exporting}
          />
        </aside>

        <div className="lg:hidden w-full bg-white">
          <Sidebar
            profile={profile}
            setProfile={setProfile}
            enabled={enabled}
            toggle={toggle}
            onOpenPlatformSettings={openPlatformSettings}
            onReset={reset}
            onExportAll={handleExportAll}
            exporting={exporting}
          />
        </div>

        <section
          ref={boardRef}
          className="relative hidden lg:block flex-1 h-screen overflow-auto infinite-board"
          onMouseDown={startBoardPan}
        >
          <div className="fixed left-[334px] bottom-8 z-20 flex flex-col gap-2 rounded-xl border border-slate-200 bg-white/90 p-2 shadow-card backdrop-blur">
            <button
              onClick={zoomIn}
              className="h-9 w-9 rounded-md text-slate-600 flex items-center justify-center text-[18px] font-semibold hover:bg-slate-100 hover:text-slate-950 focus-ring"
              title="Zoom in"
              aria-label="Zoom in"
            >
              +
            </button>
            <button
              onClick={zoomOut}
              className="h-9 w-9 rounded-md text-slate-600 flex items-center justify-center text-[18px] font-semibold hover:bg-slate-100 hover:text-slate-950 focus-ring"
              title="Zoom out"
              aria-label="Zoom out"
            >
              -
            </button>
            <button
              onClick={resetZoom}
              className="h-9 w-9 rounded-md text-slate-600 flex items-center justify-center text-[12px] font-bold hover:bg-slate-100 hover:text-slate-950 focus-ring"
              title={`Reset zoom (${Math.round(boardZoom * 100)}%)`}
              aria-label="Reset zoom"
            >
              R
            </button>
            <div className="rounded-md bg-slate-100 px-2 py-1 text-center text-[10px] font-bold text-slate-500">
              {Math.round(boardZoom * 100)}%
            </div>
          </div>
          <div className="min-w-[960px] px-12 py-10">
            <div
              className="mx-auto w-fit origin-top transition-transform duration-150"
              style={{ transform: `scale(${boardZoom})` }}
            >
              {active.length === 0 ? (
                <div className="text-center py-24 text-slate-500 text-[14px]">
                  Select at least one platform in Settings to see a preview.
                </div>
              ) : (
                <div className="space-y-8">
                  {active.map(p => {
                    const Preview = PREVIEW_COMPONENTS[p.key]
                    return (
                      <div
                        key={p.key}
                        data-preview-card
                        ref={el => (previewRefs.current[p.key] = el)}
                        onClick={e => {
                          if (hasPannedRef.current) {
                            e.preventDefault()
                            e.stopPropagation()
                            hasPannedRef.current = false
                            return
                          }
                          setSelectedPlatformKey(p.key)
                        }}
                        className={`overflow-x-visible rounded-lg transition-shadow ${
                          selectedPlatformKey === p.key ? 'ring-2 ring-blue-500 ring-offset-4 ring-offset-transparent' : ''
                        }`}
                      >
                        <Frame
                          platform={p}
                          dark={false}
                          onExport={() => handleExportOne(p.key, p.label)}
                          exportRef={el => (refs.current[p.key] = el)}
                        >
                          <Preview profile={getPlatformProfile(p.key)} dark={false} platform={p} />
                        </Frame>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {selectedPlatform && (
          <PlatformSettingsPanel
            platform={selectedPlatform}
            overrides={platformOverrides[selectedPlatform.key] || {}}
            onChange={nextOverride => updatePlatformOverride(selectedPlatform.key, nextOverride)}
            onClose={() => setSelectedPlatformKey(null)}
          />
        )}
      </main>

    </div>
  )
}
