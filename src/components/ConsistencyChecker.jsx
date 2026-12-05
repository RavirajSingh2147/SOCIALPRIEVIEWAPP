import React, { useMemo } from 'react'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { PLATFORMS } from '../data/platforms.js'

export default function ConsistencyChecker({ profile, enabled }) {
  const issues = useMemo(() => {
    const list = []
    const active = PLATFORMS.filter(p => enabled.has(p.key))

    if (!profile.profilePic) list.push('No profile photo uploaded — most platforms will show a blank placeholder.')
    if (!profile.coverPic && active.some(p => ['x', 'facebook', 'facebook-page', 'linkedin', 'linkedin-company', 'youtube'].includes(p.key))) {
      list.push('No cover photo — banner-style platforms (X, Facebook, LinkedIn, YouTube) will look empty.')
    }
    active.forEach(p => {
      if (profile.bio.length > p.bioLimit) {
        list.push(`Bio is ${profile.bio.length - p.bioLimit} characters over ${p.label}'s ${p.bioLimit}-character limit and will be cut off.`)
      }
      if (profile.name.length > p.nameLimit) {
        list.push(`Name exceeds ${p.label}'s ${p.nameLimit}-character limit.`)
      }
    })
    if (enabled.has('tiktok') && enabled.has('instagram') && profile.feed.length > 0) {
      const portraitish = true // heuristic placeholder — feed reused across both
      if (portraitish) list.push('Your feed images are shared between Instagram (square) and TikTok (vertical) — check crops on both.')
    }
    return [...new Set(list)]
  }, [profile, enabled])

  if (issues.length === 0) {
    return (
      <div className="flex items-center gap-2 text-[13px] text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 rounded-xl px-4 py-3 mb-6">
        <CheckCircle2 size={16} className="flex-shrink-0" />
        Everything looks consistent across your selected platforms.
      </div>
    )
  }

  return (
    <div className="bg-clay-500/10 border border-clay-500/25 rounded-xl px-4 py-3 mb-6">
      <div className="flex items-center gap-2 text-[13px] font-semibold text-clay-500 mb-1.5">
        <AlertTriangle size={15} /> {issues.length} thing{issues.length > 1 ? 's' : ''} to check
      </div>
      <ul className="space-y-1">
        {issues.map((issue, i) => (
          <li key={i} className="text-[12.5px] text-haze-300 pl-1">• {issue}</li>
        ))}
      </ul>
    </div>
  )
}
