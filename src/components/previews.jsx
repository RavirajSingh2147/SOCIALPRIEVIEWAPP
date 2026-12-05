import React from 'react'
import {
  BadgeCheck,
  BarChart3,
  Bell,
  Briefcase,
  Cake,
  CalendarDays,
  Camera,
  ChevronDown,
  ChevronLeft,
  CircleDollarSign,
  CirclePlay,
  Clapperboard,
  Compass,
  ExternalLink,
  Gamepad2,
  Globe2,
  GraduationCap,
  Grid3X3,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  Instagram,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MoreHorizontal,
  PanelLeft,
  Pencil,
  PlusSquare,
  Radio,
  Search,
  Settings,
  ShieldCheck,
  SquarePlus,
  Star,
  Tag,
  Video,
  Link as LinkIcon
} from 'lucide-react'
import { Avatar, CoverImage, ClampText, Placeholder } from './ui.jsx'

function PreviewCanvas({ children, height = 500 }) {
  return (
    <div
      className="w-[850px] p-4 text-[#0f1419] flex items-start gap-4"
      style={{ minHeight: height }}
    >
      {children}
    </div>
  )
}

function FeedTiles({ items, count = 6, aspect = '1/1', className = '' }) {
  return (
    <div className={`grid grid-cols-3 gap-1 ${className}`}>
      {Array.from({ length: count }).map((_, i) => {
        const item = items[i]
        return (
          <div key={i} className="bg-slate-100 overflow-hidden" style={{ aspectRatio: aspect }}>
            {item ? <img src={item.src} alt="" className="w-full h-full object-cover" /> : <Placeholder />}
          </div>
        )
      })}
    </div>
  )
}

function CleanWebCard({ profile, brand, accent, nav = [], company = false, video = false }) {
  const displayName = profile.name || (company ? 'Your Company' : 'Your Name')
  const username = profile.username || 'yourhandle'
  const website = profile.website || 'yourwebsite.com'

  return (
    <div className="w-[620px] h-[430px] bg-white shadow-sm flex overflow-hidden">
      <aside className="w-[92px] border-r border-slate-200 px-3 py-4 text-[7px]">
        <p className="font-semibold text-[10px] mb-5">{brand}</p>
        <div className="space-y-3.5">
          {nav.map(([Icon, label]) => (
            <div key={label} className="flex items-center gap-2 text-slate-700">
              <Icon size={11} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </aside>

      <main className="flex-1 bg-[#f7f7f5]">
        <div className="h-8 bg-white border-b border-slate-200 flex items-center px-5 gap-4">
          <div className="h-3 w-28 rounded bg-slate-100" />
          <div className="h-3 w-44 rounded bg-slate-100" />
          <div className="ml-auto h-4 w-4 rounded-full bg-slate-100" />
        </div>

        <div className="p-7">
          {(company || video) && (
            <div className="h-14 rounded bg-slate-100 mb-4">
              {profile.coverPic && <img src={profile.coverPic} alt="" className="w-full h-full object-cover rounded" />}
            </div>
          )}

          <div className="bg-white border border-slate-200 p-5 min-h-[150px]">
            <div className="flex items-start gap-4">
              <Avatar src={profile.profilePic} size={company ? 52 : 64} shape={company ? 'rounded' : 'circle'} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-[12px] font-bold truncate">{displayName}</p>
                  {!company && <BadgeCheck size={10} className="text-[#0a66c2]" fill="#0a66c2" />}
                </div>
                <p className="text-[8px] text-slate-500">@{username}</p>
                <ClampText text={profile.bio || (video ? 'Share your channel intro here.' : 'Write your bio...')} lines={2} className="mt-1 max-w-[270px] text-[8px]" />
                {website && <p className="mt-1 text-[8px] font-semibold" style={{ color: accent }}>{website}</p>}
                <div className="mt-3 flex gap-2">
                  <button className="rounded-full px-3 py-1 text-[8px] font-bold text-white" style={{ background: accent }}>
                    {video ? 'Subscribe' : company ? 'Follow' : 'Connect'}
                  </button>
                  <button className="rounded-full border border-slate-300 px-3 py-1 text-[8px] font-bold">Message</button>
                  <button className="rounded-full border border-slate-300 px-3 py-1 text-[8px] font-bold">More</button>
                </div>
              </div>
              <div className="w-28 space-y-2">
                <p className="text-[8px] font-semibold text-slate-500">{video ? 'Channel stats' : 'Activity'}</p>
                <div className="h-2 rounded bg-slate-100" />
                <div className="h-2 rounded bg-slate-100 w-4/5" />
                <div className="h-2 rounded bg-slate-100 w-2/3" />
              </div>
            </div>
          </div>

          <div className="mt-4 bg-white border border-slate-200 p-4">
            <p className="text-[9px] font-bold mb-3">{video ? 'Videos' : company ? 'Page posts' : 'Activity'}</p>
            <FeedTiles items={profile.feed} count={6} aspect={video ? '16/9' : '1/1'} />
          </div>
        </div>
      </main>
    </div>
  )
}

function CleanMobileCard({ profile, brand, accent, company = false, video = false }) {
  const displayName = profile.name || (company ? 'Your Company' : 'Your Name')
  const username = profile.username || 'yourhandle'

  return (
    <div className="w-[170px] h-[360px] border border-slate-300 bg-white shadow-sm flex flex-col">
      <div className="h-8 px-2 flex items-center justify-between border-b border-slate-100">
        <span className="text-[9px] font-bold">{brand}</span>
        <MoreHorizontal size={13} />
      </div>
      {(company || video) && (
        <div className="h-10 bg-slate-100">
          {profile.coverPic && <img src={profile.coverPic} alt="" className="w-full h-full object-cover" />}
        </div>
      )}
      <div className="px-3 pt-3">
        <div className="flex items-start gap-3">
          <Avatar src={profile.profilePic} size={42} shape={company ? 'rounded' : 'circle'} />
          <div className="flex-1 min-w-0">
            <p className="text-[8px] font-bold truncate">{displayName}</p>
            <p className="text-[7px] text-slate-500 truncate">@{username}</p>
            <p className="mt-1 text-[7px] text-slate-500">{profile.stats.followers} followers</p>
          </div>
        </div>
        <ClampText text={profile.bio || 'Write your bio...'} lines={2} className="mt-2 text-[7px] leading-tight" />
        <div className="mt-2 flex gap-1">
          <button className="flex-1 rounded py-1 text-[7px] font-bold text-white" style={{ background: accent }}>
            {video ? 'Subscribe' : 'Follow'}
          </button>
          <button className="flex-1 rounded border border-slate-300 py-1 text-[7px] font-bold">Message</button>
        </div>
      </div>
      <div className="mt-3 border-t border-slate-100 px-3 py-2">
        <p className="text-[7px] font-bold mb-2">{video ? 'Videos' : 'Posts'}</p>
        <FeedTiles items={profile.feed} count={6} aspect={video ? '16/9' : '1/1'} />
      </div>
      <div className="mt-auto h-8 px-3 flex items-center justify-between border-t border-slate-100 text-slate-500">
        <Home size={12} />
        <Search size={12} />
        <SquarePlus size={12} />
        <Avatar src={profile.profilePic} size={12} />
      </div>
    </div>
  )
}

function CleanTwoCardPreview({ profile, brand, accent, nav, company = false, video = false }) {
  return (
    <PreviewCanvas height={470}>
      <CleanWebCard profile={profile} brand={brand} accent={accent} nav={nav} company={company} video={video} />
      <CleanMobileCard profile={profile} brand={brand} accent={accent} company={company} video={video} />
    </PreviewCanvas>
  )
}
function InstagramMobileMock({ profile, username, displayName, highlights }) {
  const website = profile.website || 'yourwebsite.com'

  return (
    <aside className="w-[205px] shrink-0">
      <div className="mx-auto flex h-[410px] w-[190px] flex-col overflow-hidden rounded-[18px] border border-slate-200 bg-white shadow-sm">
        <div className="flex h-6 items-center justify-between px-3 text-[7px] font-bold text-[#262626]">
          <span>01:52</span>
          <div className="flex items-center gap-1">
            <span className="h-0 w-0 border-x-[3px] border-x-transparent border-b-[5px] border-b-[#6b7280]" />
            <span className="relative h-2 w-3.5 rounded-[2px] border border-[#6b7280]">
              <span className="absolute inset-y-[2px] left-[2px] right-[3px] rounded-sm bg-[#6b7280]" />
            </span>
            <span>92%</span>
          </div>
        </div>

        <div className="flex h-9 items-center justify-between px-3 text-[#262626]">
          <div className="flex min-w-0 items-center gap-1">
            <span className="truncate text-[11px] font-bold">{username}</span>
            <span className="text-[8px] text-[#8e8e8e]">v</span>
          </div>
          <div className="flex items-center gap-3">
            <SquarePlus size={13} strokeWidth={2} />
            <Menu size={14} strokeWidth={2} />
          </div>
        </div>

        <div className="px-3 pt-2">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0 rounded-full bg-gradient-to-tr from-[#ffcb00] via-[#ff3040] to-[#d300c5] p-[1.5px]">
              <div className="rounded-full bg-white p-[2px]">
                <Avatar src={profile.profilePic} size={56} />
              </div>
              <span className="absolute bottom-0.5 right-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#0095f6] text-[10px] font-bold leading-none text-white">+</span>
            </div>
            <div className="grid flex-1 grid-cols-3 text-center text-[#262626]">
              <div><p className="text-[12px] font-bold leading-tight">{profile.stats.posts}</p><p className="text-[7px] leading-tight">posts</p></div>
              <div><p className="text-[12px] font-bold leading-tight">{profile.stats.followers}</p><p className="text-[7px] leading-tight">followers</p></div>
              <div><p className="text-[12px] font-bold leading-tight">{profile.stats.following}</p><p className="text-[7px] leading-tight">following</p></div>
            </div>
          </div>

          <div className="mt-2 text-[#262626]">
            <p className="text-[8px] font-bold">{displayName}</p>
            <ClampText text={profile.bio || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce in libero quis mi mattis.'} lines={3} className="mt-0.5 text-[7px] leading-tight text-[#262626]" />
            {website && <p className="mt-1 truncate text-[7px] font-bold text-[#00376b]">{website}</p>}
          </div>

          <div className="mt-3 grid grid-cols-4 gap-2">
            {highlights.slice(0, 4).map(h => (
              <div key={h.id} className="min-w-0 text-center">
                <div className="mx-auto flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#8e8e8e] text-[9px] font-bold text-white">
                  {h.src ? (
                    <img src={h.src} alt="" className="h-full w-full object-cover" />
                  ) : (
                    h.id === 'new' ? '' : (h.label?.[0]?.toUpperCase() || '')
                  )}
                </div>
                <p className="mt-1 truncate text-[6px] font-semibold text-[#262626]">{h.label || 'Lorem ipsum'}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex justify-around border-t border-[#dbdbdb] text-[#262626]">
          <span className="-mt-px flex flex-1 justify-center border-t border-[#262626] py-2"><Grid3X3 size={13} /></span>
          <span className="flex flex-1 justify-center py-2 text-[#8e8e8e]"><Video size={13} /></span>
          <span className="flex flex-1 justify-center py-2 text-[#8e8e8e]"><Tag size={13} /></span>
        </div>

        <div className="grid grid-cols-3 gap-[1px]">
          {Array.from({ length: 6 }).map((_, i) => {
            const item = profile.feed[i]
            return (
              <div key={i} className={`aspect-square overflow-hidden ${i % 2 === 0 ? 'bg-[#a6a6a6]' : 'bg-[#cfcfcf]'}`}>
                {item ? <img src={item.src} alt="" className="h-full w-full object-cover" /> : null}
              </div>
            )
          })}
        </div>

        <div className="mt-auto flex h-10 items-center justify-between border-t border-[#dbdbdb] px-3 text-[#262626]">
          <Home size={15} strokeWidth={2} />
          <Search size={15} strokeWidth={2} />
          <Video size={15} strokeWidth={2} />
          <Heart size={15} strokeWidth={2} />
          <Avatar src={profile.profilePic} size={15} />
        </div>
      </div>
    </aside>
  )
}

export function InstagramPreview({ profile }) {
  const username = profile.username || 'yourUserName'
  const displayName = profile.name || 'Your Name'
  const website = profile.website || 'yourwebsite.com'
  const highlights = profile.highlights?.length ? profile.highlights : [{ id: 'new', label: 'New' }]
  const navItems = [
    [Home, 'Home'],
    [Search, 'Search'],
    [Compass, 'Explore'],
    [Video, 'Reels'],
    [MessageCircle, 'Messages'],
    [Bell, 'Notifications'],
    [SquarePlus, 'Create'],
    [Grid3X3, 'Dashboard']
  ]

  return (
    <PreviewCanvas height={500}>
      <div className="w-[640px] h-[462px] bg-white shadow-sm flex overflow-hidden ring-1 ring-slate-100">
        <aside className="w-[126px] border-r border-[#dbdbdb] px-4 py-5 flex flex-col bg-white">
          <p className="font-serif italic font-semibold text-[18px] mb-8 leading-none">Instagram</p>
          <div className="space-y-[17px]">
            {navItems.map(([Icon, label]) => (
              <div key={label} className="flex items-center gap-3 text-[8px] font-semibold text-black">
                <Icon size={13} strokeWidth={1.8} />
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-auto flex items-center gap-3 text-[8px] font-semibold text-black">
            <Avatar src={profile.profilePic} size={18} />
            <span>Profile</span>
          </div>
        </aside>

        <section className="flex-1 overflow-hidden bg-white px-10 py-7">
          <div className="mx-auto max-w-[460px]">
            <div className="flex items-start gap-[54px]">
              <div className="shrink-0 pt-1">
                <div className="rounded-full bg-gradient-to-tr from-[#ffcb00] via-[#ff3040] to-[#d300c5] p-[2px]">
                  <div className="rounded-full bg-white p-[3px]">
                    <Avatar src={profile.profilePic} size={88} />
                  </div>
                </div>
              </div>

              <div className="min-w-0 flex-1 pt-2">
                <div className="mb-4 flex items-center gap-2">
                  <span className="max-w-[118px] truncate text-[10px] font-semibold text-black">{username}</span>
                  <BadgeCheck size={10} className="shrink-0 text-[#0095f6]" fill="#0095f6" />
                  <button className="h-[20px] rounded-[4px] bg-[#0095f6] px-3 text-[7px] font-bold text-white">Follow</button>
                  <button className="h-[20px] rounded-[4px] bg-[#efefef] px-3 text-[7px] font-bold text-black">Message</button>
                  <MoreHorizontal size={13} className="text-black" />
                </div>

                <div className="mb-4 flex gap-6 whitespace-nowrap text-[8px] text-black">
                  <span><strong className="font-bold">{profile.stats.posts}</strong> posts</span>
                  <span><strong className="font-bold">{profile.stats.followers}</strong> followers</span>
                  <span><strong className="font-bold">{profile.stats.following}</strong> following</span>
                </div>

                <p className="text-[8px] font-bold text-black">{displayName}</p>
                <ClampText text={profile.bio || 'Write your bio...'} lines={2} className="mt-0.5 max-w-[230px] text-[8px] leading-tight text-black" />
                {website && <p className="mt-0.5 truncate text-[8px] font-bold text-[#00376b]">{website}</p>}
              </div>
            </div>

            <div className="ml-[96px] mt-8 flex gap-6">
              {highlights.slice(0, 4).map(h => (
                <div key={h.id} className="w-[50px] text-center">
                  <div className="mx-auto flex h-[42px] w-[42px] items-center justify-center overflow-hidden rounded-full border border-[#dbdbdb] bg-[#fafafa]">
                    {h.src ? (
                      <img src={h.src} alt="" className="h-full w-full object-cover" />
                    ) : h.id === 'new' ? (
                      <PlusSquare size={18} className="text-[#c7c7c7]" strokeWidth={1.4} />
                    ) : (
                      <span className="text-[12px] font-semibold text-slate-400">{h.label?.[0]?.toUpperCase() || '+'}</span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-[7px] font-bold text-black">{h.label || 'New'}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-[#dbdbdb]">
              <div className="flex justify-center gap-12 text-[6px] font-bold tracking-normal text-[#8e8e8e]">
                <span className="-mt-px flex items-center gap-1 border-t border-black py-3 text-black"><Grid3X3 size={10} /> POSTS</span>
                <span className="flex items-center gap-1 py-3"><Video size={10} /> REELS</span>
                <span className="flex items-center gap-1 py-3"><Tag size={10} /> TAGGED</span>
              </div>

              <div className="grid grid-cols-3 gap-[3px]">
                {Array.from({ length: 6 }).map((_, i) => {
                  const item = profile.feed[i]
                  return (
                    <div key={i} className="aspect-square overflow-hidden bg-[#eef2f7]">
                      {item ? <img src={item.src} alt="" className="h-full w-full object-cover" /> : <Placeholder />}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      <InstagramMobileMock profile={profile} username={username} displayName={displayName} highlights={highlights} />
    </PreviewCanvas>
  )
}

export function TikTokPreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="TikTok"
      accent="#FE2C55"
      nav={[[Home, 'For You'], [Search, 'Search'], [Video, 'Live'], [MessageCircle, 'Inbox'], [Grid3X3, 'Profile']]}
      video
    />
  )
}

export function XPreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="X"
      accent="#111111"
      nav={[[Home, 'Home'], [Search, 'Explore'], [Bell, 'Notifications'], [MessageCircle, 'Messages'], [Grid3X3, 'Profile']]}
    />
  )
}

export function ThreadsPreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="Threads"
      accent="#111111"
      nav={[[Home, 'Home'], [Search, 'Search'], [MessageCircle, 'Replies'], [Bell, 'Activity'], [Grid3X3, 'Profile']]}
    />
  )
}

export function FacebookPreview({ profile }) {
  const displayName = profile.name || 'Your Name'
  const friends = profile.stats.followers || '1,260'
  const posts = profile.stats.posts || '6'

  return (
    <PreviewCanvas height={640}>
      <FacebookMobileProfile profile={profile} displayName={displayName} friends={friends} posts={posts} />
      <FacebookDesktopProfile profile={profile} displayName={displayName} friends={friends} />
    </PreviewCanvas>
  )
}

function FacebookMobileProfile({ profile, displayName, friends, posts }) {
  return (
    <aside className="w-[246px] shrink-0">
      <div className="mx-auto h-[600px] w-[232px] overflow-hidden rounded-[16px] bg-white shadow-sm ring-1 ring-slate-200">
        <div className="flex h-[28px] items-center justify-between px-4 text-[9px] font-semibold text-[#050505]">
          <span>11:47</span>
          <span className="text-[8px] text-[#65676b]">105 KB/s &nbsp; 90%</span>
        </div>

        <div className="flex h-[48px] items-center gap-3 border-b border-[#dddfe2] px-3 text-[#050505]">
          <ChevronLeft size={25} strokeWidth={3.2} />
          <p className="min-w-0 flex-1 truncate text-[18px] font-bold">{displayName}</p>
          <ChevronDown size={18} fill="#050505" strokeWidth={3} />
          <Pencil size={19} fill="#050505" strokeWidth={2.6} />
          <Search size={25} strokeWidth={3} />
          <MoreHorizontal size={24} strokeWidth={3} />
        </div>

        <div className="relative h-[118px] bg-[linear-gradient(120deg,#eef1f5,#dfe4eb)]">
          {profile.coverPic && <CoverImage src={profile.coverPic} pos={profile.coverPos} height={118} />}
          <button className="absolute bottom-3 right-4 flex items-center justify-center rounded-full border-2 border-white bg-black text-white" style={{ height: 24, width: 24 }}>
            <Camera size={14} fill="white" />
          </button>
        </div>

        <div className="relative px-4 pb-3">
          <div className="-mt-[42px] flex items-end gap-3">
            <div className="relative">
              <div className="h-[84px] w-[84px] overflow-hidden rounded-full border-2 border-white bg-[linear-gradient(135deg,#f2f3f5,#dfe3ea)] shadow-[0_1px_3px_rgba(15,23,42,0.16)]">
                {profile.profilePic && <img src={profile.profilePic} alt="" className="h-full w-full object-cover" />}
              </div>
              <button className="absolute bottom-0 right-0 flex h-[25px] w-[25px] items-center justify-center rounded-full border-2 border-white bg-[#e4e6eb]">
                <Camera size={14} fill="#050505" />
              </button>
              <div className="absolute -top-[39px] -left-1 rounded-[17px] bg-white px-3 py-3 text-[14px] text-[#050505] shadow-[0_1px_10px_rgba(15,23,42,0.12)]">
                <span className="whitespace-nowrap">Share a note...</span>
                <span className="absolute -bottom-[6px] left-[45%] h-4 w-4 rotate-45 bg-white" />
              </div>
            </div>
            <div className="min-w-0 pb-3">
              <h2 className="truncate text-[20px] font-extrabold leading-tight">{displayName}</h2>
              <p className="mt-1 whitespace-nowrap text-[12px] text-[#050505]"><span className="font-bold">{friends}</span> friends &bull; {posts} posts</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 overflow-hidden whitespace-nowrap text-[10px] font-bold">
            <span className="flex items-center gap-1"><MapPin size={15} fill="#050505" /> Your location</span>
            <span className="text-[#65676b]">·</span>
            <span className="flex items-center gap-1"><Briefcase size={15} fill="#050505" /> Your work</span>
            <span className="text-[#65676b]">·</span>
            <span className="flex items-center gap-1"><GraduationCap size={15} fill="#050505" /> Your education</span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-2">
            <button className="flex h-[40px] items-center justify-center gap-1.5 rounded-[7px] bg-[#0866ff] text-[13px] font-bold text-white">
              <span className="flex h-5 w-5 items-center justify-center rounded-full border-2 border-white text-[18px] leading-none">+</span>
              Add to story
            </button>
            <button className="flex h-[40px] items-center justify-center gap-1.5 rounded-[7px] bg-[#e4e6eb] text-[13px] font-bold">
              <Pencil size={17} fill="#050505" />
              Edit profile
            </button>
          </div>
        </div>

        <div className="h-[5px] bg-[#ccd0d5]" />
        <div className="grid h-[50px] grid-cols-3 border-b border-[#dddfe2] text-center text-[17px] text-[#65676b]">
          <span className="flex items-center justify-center border-b-2 border-[#0866ff] font-medium text-[#0866ff]">All</span>
          <span className="flex items-center justify-center">Photos</span>
          <span className="flex items-center justify-center">Reels</span>
        </div>

        <div className="px-4 py-4 text-[#050505]">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-[18px] font-bold">Personal details</h3>
            <Pencil size={18} className="text-[#65676b]" />
          </div>
          <div className="space-y-4 text-[14px]">
            <MobileDetail icon={MapPin} text="Your location" />
            <MobileDetail icon={Home} text="Your hometown" />
            <MobileDetail icon={Cake} text="DD Month YYYY" />
            <MobileDetail icon={CirclePlay} text="Gender" />
          </div>

          <div className="mt-6 flex items-center justify-between">
            <h3 className="text-[18px] font-bold">Work</h3>
            <Pencil size={18} className="text-[#65676b]" />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-[7px] bg-[#e4e6eb] text-[#65676b]"><Briefcase size={22} /></span>
            <div>
              <p className="text-[14px] font-bold">Your work</p>
              <p className="text-[12px] text-[#65676b]">Your role</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}

function MobileDetail({ icon: Icon, text }) {
  return (
    <p className="flex items-center gap-5">
      <Icon size={24} strokeWidth={2.4} className="shrink-0 text-[#050505]" />
      <span>{text}</span>
    </p>
  )
}

function FacebookDesktopProfile({ profile, displayName, friends }) {
  return (
    <div className="h-[600px] w-[588px] overflow-hidden bg-[#f0f2f5] text-[#050505] shadow-sm">
      <header className="flex h-[32px] items-center border-b border-[#dddfe2] bg-white px-2 shadow-sm">
        <div className="flex w-[154px] items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1877f2] text-[20px] font-black text-white">f</span>
          <div className="flex h-[21px] w-[118px] items-center gap-1 rounded-full bg-[#f0f2f5] px-2 text-[8px] text-[#65676b]">
            <Search size={9} />
            Search Facebook
          </div>
        </div>
        <nav className="flex flex-1 justify-center gap-8 text-[#65676b]">
          <Home size={15} />
          <Video size={15} />
          <Briefcase size={15} />
          <Globe2 size={15} />
          <Gamepad2 size={15} />
        </nav>
        <div className="flex w-[154px] items-center justify-end gap-1.5">
          {[Grid3X3, MessageCircle, Bell].map((Icon, i) => (
            <span key={i} className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4e6eb]"><Icon size={12} fill="#050505" /></span>
          ))}
          <Avatar src={profile.profilePic} size={24} />
          <ChevronDown size={10} fill="#050505" />
        </div>
      </header>

      <section className="bg-white shadow-[0_1px_4px_rgba(15,23,42,0.12)]">
        <div className="mx-auto w-[548px]">
          <div className="relative h-[188px] rounded-b-[4px] bg-[linear-gradient(120deg,#eef1f5,#dce2ea)]">
            {profile.coverPic && <CoverImage src={profile.coverPic} pos={profile.coverPos} height={188} radius={4} />}
            <button className="absolute bottom-3 right-4 flex h-6 items-center gap-1.5 rounded-[4px] bg-white px-2.5 text-[8px] font-bold shadow-sm">
              <Camera size={9} fill="#050505" />
              Edit cover photo
            </button>
          </div>

          <div className="relative min-h-[82px] px-5">
            <div className="absolute -top-[10px] left-5 h-[82px] w-[82px] overflow-hidden rounded-full border-[3px] border-white bg-[linear-gradient(135deg,#f2f3f5,#dfe3ea)] shadow-sm">
              {profile.profilePic && <img src={profile.profilePic} alt="" className="h-full w-full object-cover" />}
              <button className="absolute bottom-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#e4e6eb]">
                <Camera size={9} fill="#050505" />
              </button>
            </div>

            <div className="ml-[104px] flex min-h-[78px] items-center justify-between">
              <div>
                <h2 className="text-[20px] font-extrabold leading-tight">{displayName}</h2>
                <p className="mt-1 text-[9px] text-[#050505]">{friends} friends</p>
                <div className="mt-2 flex items-center gap-5 text-[8px] font-semibold">
                  <span className="flex items-center gap-1"><MapPin size={8} fill="#050505" /> Your location</span>
                  <span className="flex items-center gap-1"><Briefcase size={8} fill="#050505" /> Your work</span>
                  <span className="flex items-center gap-1"><GraduationCap size={9} fill="#050505" /> Your education</span>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-1.5">
                <button className="flex h-[22px] items-center gap-1 rounded-[4px] bg-[#0866ff] px-3 text-[8px] font-bold text-white"><span className="text-[12px] leading-none">+</span> Add to story</button>
                <button className="flex h-[22px] items-center gap-1 rounded-[4px] bg-[#e4e6eb] px-3 text-[8px] font-bold"><Pencil size={9} fill="#050505" /> Edit profile</button>
                <button className="flex h-[22px] w-7 items-center justify-center rounded-[4px] bg-[#e4e6eb]"><ChevronDown size={10} fill="#050505" /></button>
              </div>
            </div>

            <div className="flex h-[36px] items-center border-t border-[#dadde1]">
              {['All', 'About', 'Friends', 'Photos', 'Reels'].map(label => (
                <span key={label} className={`flex h-full items-center px-4 text-[8px] font-semibold ${label === 'All' ? 'border-b-2 border-[#0866ff] text-[#0866ff]' : 'text-[#65676b]'}`}>{label}</span>
              ))}
              <span className="flex h-full items-center gap-1 px-4 text-[8px] font-semibold text-[#65676b]">More <ChevronDown size={8} fill="#65676b" /></span>
              <button className="ml-auto flex h-6 w-7 items-center justify-center rounded-[4px] bg-[#e4e6eb]"><MoreHorizontal size={13} /></button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-[548px] grid-cols-[230px_1fr] gap-3 pt-2">
        <div className="rounded-[5px] border border-[#dddfe2] bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[11px] font-bold">Personal details</p>
            <Pencil size={11} className="text-[#65676b]" />
          </div>
          <div className="space-y-3 text-[8px]">
            <DesktopDetail icon={MapPin} text="Lives in Your location" />
            <DesktopDetail icon={Home} text="From Your hometown" />
            <DesktopDetail icon={Cake} text="DD Month YYYY" />
            <DesktopDetail icon={CirclePlay} text="Gender" />
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[11px] font-bold">Work</p>
            <Pencil size={11} className="text-[#65676b]" />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-[4px] bg-[#e4e6eb] text-[#65676b]"><Briefcase size={14} /></span>
            <div className="text-[8px]">
              <p className="font-bold">Your work</p>
              <p className="text-[#65676b]">Your role</p>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <p className="text-[11px] font-bold">Education</p>
            <Pencil size={11} className="text-[#65676b]" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="rounded-[5px] border border-[#dddfe2] bg-white p-2 shadow-sm">
            <div className="flex items-center gap-2">
              <Avatar src={profile.profilePic} size={22} />
              <div className="flex h-6 flex-1 items-center rounded-full bg-[#f0f2f5] px-3 text-[8px] text-[#65676b]">What's on your mind?</div>
            </div>
            <div className="mt-2 grid grid-cols-3 border-t border-[#e4e6eb] pt-2 text-center text-[8px] text-[#65676b]">
              <span className="flex items-center justify-center gap-1"><Radio size={12} className="text-[#f3425f]" fill="#f3425f" /> Live video</span>
              <span className="flex items-center justify-center gap-1"><ImageIcon size={12} className="text-[#45bd62]" fill="#45bd62" /> Photo/video</span>
              <span className="flex items-center justify-center gap-1"><Megaphone size={12} className="text-[#1d9bf0]" fill="#1d9bf0" /> Life update</span>
            </div>
          </div>

          <div className="rounded-[5px] border border-[#dddfe2] bg-white shadow-sm">
            <div className="flex h-8 items-center justify-between border-b border-[#dddfe2] px-3">
              <p className="text-[11px] font-bold">Posts</p>
              <div className="flex gap-1.5">
                <button className="rounded-[4px] bg-[#e4e6eb] px-3 py-1 text-[8px] font-bold">Filters</button>
                <button className="rounded-[4px] bg-[#e4e6eb] px-3 py-1 text-[8px] font-bold">Manage posts</button>
              </div>
            </div>
            <div className="grid h-9 grid-cols-2 text-center text-[8px] font-semibold">
              <span className="flex items-center justify-center border-b-2 border-[#0866ff] text-[#0866ff]">List view</span>
              <span className="flex items-center justify-center text-[#65676b]">Grid view</span>
            </div>
          </div>

          <div className="rounded-[5px] border border-[#dddfe2] bg-white p-3 shadow-sm">
            <div className="flex gap-2">
              <Avatar src={profile.profilePic} size={24} />
              <div className="flex-1 space-y-2 pt-1">
                <div className="h-2 w-4/5 rounded bg-[#e4e6eb]" />
                <div className="h-2 w-1/2 rounded bg-[#e4e6eb]" />
              </div>
              <MoreHorizontal size={13} className="text-[#65676b]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function DesktopDetail({ icon: Icon, text }) {
  return (
    <p className="flex items-center gap-2">
      <Icon size={12} className="shrink-0 text-[#050505]" />
      <span>{text}</span>
    </p>
  )
}

function FacebookManagerItem({ icon: Icon, label, external = false }) {
  return (
    <div className="flex h-[26px] items-center gap-2 px-1 text-[9px] font-semibold text-[#050505]">
      <Icon size={14} strokeWidth={1.75} className="shrink-0 text-[#050505]" />
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {external && <ExternalLink size={9} strokeWidth={2.4} className="shrink-0 text-[#050505]" />}
    </div>
  )
}

function FacebookActionButton({ children, icon: Icon, primary = false }) {
  return (
    <button className={`flex h-[22px] items-center gap-1.5 rounded-[4px] px-2.5 text-[8px] font-bold ${primary ? 'bg-[#0866ff] text-white' : 'bg-[#e4e6eb] text-[#050505]'}`}>
      <Icon size={10} strokeWidth={2.4} fill={primary ? 'white' : '#050505'} />
      <span className="whitespace-nowrap">{children}</span>
    </button>
  )
}

export function FacebookPagePreview({ profile }) {
  const displayName = profile.name || 'Your Name'
  const website = profile.website || 'yourwebsite.com'
  const followers = profile.stats.followers || '1,260'
  const following = profile.stats.following || '299'
  const pageType = 'Public figure'
  const tools = [
    [BarChart3, 'Professional dashboard'],
    [PanelLeft, 'Insights'],
    [CalendarDays, 'Planner'],
    [CircleDollarSign, 'Monetisation'],
    [Megaphone, 'Ad Centre'],
    [Pencil, 'Create ads'],
    [Instagram, 'Boost Instagram post'],
    [Settings, 'Settings']
  ]
  const moreTools = [
    [ShieldCheck, 'Meta Verified', false],
    [Briefcase, 'Leads Centre', true],
    [CirclePlay, 'Meta Business Suite', true]
  ]

  return (
    <div className="h-[510px] w-[850px] overflow-hidden bg-[#f0f2f5] text-[#050505] shadow-sm">
      <div className="flex h-full">
        <aside className="w-[182px] shrink-0 border-r border-[#d8dbe0] bg-white px-2.5 py-3 shadow-[2px_0_8px_rgba(15,23,42,0.08)]">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[14px] font-bold leading-none">Manage Page</p>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e4e6eb]">
              <PanelLeft size={12} fill="#050505" />
            </span>
          </div>

          <div className="flex items-center gap-2.5 pb-3">
            <Avatar src={profile.profilePic} size={28} />
            <p className="max-w-[108px] truncate text-[10px] font-bold">{displayName}</p>
          </div>

          <div className="border-t border-[#ced0d4] pt-2">
            {tools.map(([Icon, label]) => (
              <FacebookManagerItem key={label} icon={Icon} label={label} />
            ))}
          </div>

          <div className="mt-2">
            <div className="flex items-center justify-between px-1 text-[9px] font-semibold">
              <span>More tools</span>
              <div className="flex items-center gap-2">
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#dbeafe] px-1 text-[8px] font-bold text-[#1877f2]">1</span>
                <span className="text-[11px] leading-none">^</span>
              </div>
            </div>
            <p className="mb-2 px-1 text-[7.5px] text-[#65676b]">Manage your business across Meta apps.</p>
            {moreTools.map(([Icon, label, external]) => (
              <FacebookManagerItem key={label} icon={Icon} label={label} external={external} />
            ))}
          </div>

          <div className="mt-[58px] border-t border-[#ced0d4] pt-2">
            <button className="flex h-[22px] w-full items-center justify-center gap-1.5 rounded-[4px] bg-[#0866ff] text-[8.5px] font-bold text-white shadow-sm">
              <Megaphone size={10} fill="white" />
              Advertise
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-hidden bg-[#f0f2f5]">
          <section className="bg-white shadow-[0_1px_4px_rgba(15,23,42,0.16)]">
            <div className="mx-auto w-[640px]">
              <div className="relative h-[224px] rounded-b-[5px] bg-[linear-gradient(120deg,#f2f4f8,#e4e8ef)]">
                {profile.coverPic && (
                  <CoverImage src={profile.coverPic} pos={profile.coverPos} height={224} radius={5} />
                )}
                <button className="absolute bottom-2 right-4 flex h-7 items-center gap-1.5 rounded-[5px] bg-white px-3 text-[8.5px] font-bold shadow-[0_1px_5px_rgba(15,23,42,0.18)]">
                  <Camera size={11} fill="#050505" />
                  Add Cover Photo
                </button>
              </div>

              <div className="relative min-h-[126px] px-3 pb-0">
                <div className="absolute -top-[10px] left-[7px]">
                  <div className="relative">
                    <div className="flex h-[111px] w-[111px] items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-[linear-gradient(135deg,#f2f3f5,#dfe3ea)] shadow-[0_1px_3px_rgba(15,23,42,0.18)]">
                      {profile.profilePic ? <img src={profile.profilePic} alt="" className="h-full w-full object-cover" /> : null}
                    </div>
                    <span className="absolute left-[54px] top-1 flex h-[5px] w-[5px] rounded-full border border-white bg-white" />
                    <div className="absolute -top-8 left-2 rounded-full bg-white px-3 py-2 text-[7.5px] text-[#4b4f56] shadow-[0_1px_8px_rgba(15,23,42,0.15)]">
                      Add profile picture
                      <span className="absolute -bottom-[5px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
                    </div>
                  </div>
                </div>

                <div className="ml-[126px] flex min-h-[104px] items-start justify-between pt-5">
                  <div className="min-w-0">
                    <h2 className="truncate text-[22px] font-extrabold leading-tight">{displayName}</h2>
                    <p className="mt-1 text-[9px] text-[#4b4f56]">{followers} followers · {following} following</p>
                    <ClampText text={profile.bio || 'Write your bio...'} lines={1} className="mt-2 max-w-[290px] text-[9px] leading-tight text-[#4b4f56]" />
                    <p className="mt-1 flex items-center gap-1 text-[9px] font-bold text-[#0866ff]">
                      <LinkIcon size={9} />
                      {website}
                    </p>
                  </div>

                  <div className="mt-1 flex shrink-0 items-center gap-2">
                    <FacebookActionButton primary icon={BarChart3}>Professional dashboard</FacebookActionButton>
                    <FacebookActionButton icon={Pencil}>Edit</FacebookActionButton>
                    <FacebookActionButton icon={Megaphone}>Advertise</FacebookActionButton>
                  </div>
                </div>

                <div className="ml-[126px] flex items-center gap-1 border-t border-[#dadde1] py-2 text-[9px] text-[#4b4f56]">
                  <Globe2 size={10} fill="#8a8d91" className="text-[#8a8d91]" />
                  <span>{pageType}</span>
                </div>

                <div className="flex h-[36px] items-center border-t border-[#dadde1]">
                  {['All', 'About', 'Reels', 'Photos', 'Followers'].map(label => (
                    <span key={label} className={`flex h-full items-center px-4 text-[9px] font-semibold ${label === 'All' ? 'border-b-2 border-[#0866ff] text-[#0866ff]' : 'text-[#65676b]'}`}>{label}</span>
                  ))}
                  <span className="flex h-full items-center gap-1 px-4 text-[9px] font-semibold text-[#65676b]">More <span className="text-[8px]">v</span></span>
                  <button className="ml-auto flex h-6 w-7 items-center justify-center rounded-[5px] bg-[#e4e6eb]">
                    <MoreHorizontal size={13} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto grid w-[640px] grid-cols-[242px_1fr] gap-2.5 pt-2">
            <div className="rounded-[8px] border border-[#dddfe2] bg-white px-3 py-3 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[12px] font-bold">Details</p>
                <Pencil size={11} className="text-[#65676b]" />
              </div>
              <div className="space-y-2.5 text-[9px] text-[#050505]">
                <p className="flex items-center gap-2"><Globe2 size={13} className="text-[#65676b]" /> {pageType}</p>
                <p className="flex items-center gap-2"><Star size={13} /> Not yet rated (0 reviews) <Info size={10} className="text-[#65676b]" /></p>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#dddfe2] bg-white px-3 py-2 shadow-sm">
              <div className="flex items-center gap-2">
                <Avatar src={profile.profilePic} size={24} />
                <div className="flex h-6 flex-1 items-center rounded-full bg-[#f0f2f5] px-3 text-[9px] text-[#65676b]">What's on your mind?</div>
              </div>
              <div className="mt-2 border-t border-[#e4e6eb] pt-2">
                <div className="grid grid-cols-3 text-center text-[8.5px] font-semibold text-[#65676b]">
                  <span className="flex items-center justify-center gap-1"><ImageIcon size={14} className="text-[#45bd62]" fill="#45bd62" /> Photo/video</span>
                  <span className="flex items-center justify-center gap-1"><Clapperboard size={14} className="text-[#f3425f]" fill="#f3425f" /> Reel</span>
                  <span className="flex items-center justify-center gap-1"><Radio size={14} className="text-[#f3425f]" fill="#f3425f" /> Live video</span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export function LinkedInPreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="LinkedIn"
      accent="#0A66C2"
      nav={[[Home, 'Home'], [Search, 'Search'], [MessageCircle, 'Messaging'], [Bell, 'Notifications'], [Grid3X3, 'Jobs']]}
    />
  )
}

export function LinkedInCompanyPreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="LinkedIn Company Page"
      accent="#0A66C2"
      nav={[[Home, 'Home'], [Search, 'Search'], [Grid3X3, 'Pages'], [Bell, 'Notifications'], [MessageCircle, 'Messages']]}
      company
    />
  )
}

export function YouTubePreview({ profile }) {
  return (
    <CleanTwoCardPreview
      profile={profile}
      brand="YouTube"
      accent="#FF0000"
      nav={[[Home, 'Home'], [Search, 'Search'], [Video, 'Shorts'], [Grid3X3, 'Subscriptions'], [Bell, 'You']]}
      video
    />
  )
}

export const PREVIEW_COMPONENTS = {
  instagram: InstagramPreview,
  tiktok: TikTokPreview,
  x: XPreview,
  threads: ThreadsPreview,
  facebook: FacebookPreview,
  'facebook-page': FacebookPagePreview,
  linkedin: LinkedInPreview,
  'linkedin-company': LinkedInCompanyPreview,
  youtube: YouTubePreview
}
