# PreviewMyProfile

A client-side tool for previewing your social profile (name, username, bio, photos)
across Instagram, TikTok, X, Threads, Facebook, Facebook Page, LinkedIn,
LinkedIn Company, and YouTube — before you actually update them. Installable as a
PWA on mobile and desktop.

## What's included vs the original site

**Rebuilt:**
- All 10 platform preview cards, global settings (name/username/website/bio/photos)
- Per-platform character limits with live counters
- Cover photo position/zoom adjustment
- Dark/light preview toggle
- Instagram highlights, feed grid drag-reorder, LinkedIn Featured, YouTube thumbnails
- Export single preview as PNG, or export all as a ZIP — **free, no "share to unlock" gate**

**New, not in the original:**
- **Consistency Checker** — flags missing photos, bio-length overflows per platform,
  and crop mismatches before you export
- **Editable stats** (followers/following/posts/likes) so previews look realistic
- **Autosave to localStorage** — your draft persists across reloads, no account needed
- **Installable PWA** — "Add to Home Screen" on mobile behaves like a native app

## Coming soon (scaffolded, not yet built)
- Server-side/shareable preview links
- More platforms (Snapchat, Pinterest, Discord)
- Team/brand kits (save multiple profile presets)

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Stack
React 18 + Vite + Tailwind CSS, `vite-plugin-pwa` for installability,
`html-to-image` + `jszip` + `file-saver` for exports. No backend — everything
(photos, text) stays in the browser and in `localStorage`.
