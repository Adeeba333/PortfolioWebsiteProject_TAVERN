import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Home, Menu, PanelLeftClose, PanelLeftOpen, UserCircle, X } from 'lucide-react'
import { GiScrollQuill, GiDiscussion, GiVillage, GiMusicalScore, GiSun } from 'react-icons/gi'
import { AiOutlineFileSearch } from 'react-icons/ai'
import { SiHeroicgameslauncher } from 'react-icons/si'
import { BsFillMoonStarsFill } from 'react-icons/bs'
import { BiBookHeart } from 'react-icons/bi'
import { useApp, useLocal } from '../store.jsx'
import { startMusic, stopMusic } from '../music.js'

const row = 'flex w-full items-center gap-3 rounded-lg px-3 py-2 font-display text-lg hover:bg-white/15'

export default function Layout() {
    const { theme, toggleTheme, musicOn, toggleMusic, user, wishlist } = useApp()
    const [open, setOpen] = useState(false)
    const [collapsed, setCollapsed] = useLocal('tv-sidebar', false)
    const { pathname } = useLocation()

    useEffect(() => setOpen(false), [pathname])

    useEffect(() => {
        if (musicOn) startMusic()
        else stopMusic()
    }, [musicOn])

    const active = ({ isActive }) => `${row} ${isActive ? 'bg-white/20' : ''}`

    return (
        <div className="flex min-h-screen bg-parchment font-sans text-ink dark:bg-cellar dark:text-parchment">
        {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)} />}
        <aside className={`fixed inset-y-0 left-0 z-40 w-60 border-r-2 border-ink bg-oak text-parchment transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 dark:bg-[#3a2019] ${open ? 'translate-x-0' : '-translate-x-full'} ${collapsed ? 'md:hidden' : ''}`}>
            <div className="flex h-16 items-center justify-between border-b-2 border-ink px-4">
            <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold"><img src="/logo.svg" alt="" className="h-10 w-10" /> TAVERN</Link>
            <button className="md:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav className="flex flex-col gap-1 p-3">
            <NavLink to="/search" className={active}><AiOutlineFileSearch size={20} /> Search</NavLink>
            <NavLink to="/chat" className={active}><GiDiscussion size={20} /> Chat</NavLink>
            <NavLink to="/reviews?tab=mine" className={active}><GiScrollQuill size={20} /> Review</NavLink>
            <button className={row} onClick={toggleTheme}>{theme === 'dark' ? <BsFillMoonStarsFill size={20} /> : <GiSun size={20} />} Theme: {theme === 'dark' ? 'Dark' : 'Light'}</button>
            <button className={row} onClick={toggleMusic} aria-pressed={musicOn}><GiMusicalScore size={20} className={musicOn ? '' : 'opacity-50'} /> Music: {musicOn ? 'On' : 'Off'}</button>
            <hr className="my-2 border-parchment/30" />
            <NavLink to="/" end className={active}><Home size={20} /> Home</NavLink>
            <NavLink to="/games" className={active}><SiHeroicgameslauncher size={20} /> Games</NavLink>
            <NavLink to="/communities" className={active}><GiVillage size={20} /> Communities</NavLink>
            <NavLink to="/wishlist" className={active}><BiBookHeart size={20} /> Wishlist ({wishlist.games.length + wishlist.merch.length})</NavLink>
            </nav>
        </aside>

        <div className="min-w-0 flex-1">
            <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b-2 border-ink bg-blood px-4 text-parchment">
            <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
            <button className="hidden md:block" onClick={() => setCollapsed((c) => !c)} aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'} aria-expanded={!collapsed}>
                {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </button>
            <Link to="/" className={`flex items-center gap-2 font-display text-xl font-bold ${collapsed ? '' : 'md:hidden'}`}><img src="/logo.svg" alt="" className="h-9 w-9" /> TAVERN</Link>
            <Link to={user ? '/profile' : '/auth'} className="ml-auto" aria-label={user ? 'Your profile' : 'Sign in'}>
                {user?.photo
                ? <img src={user.photo} alt="" className="h-10 w-10 rounded-full border-2 border-parchment object-cover" />
                : <UserCircle size={40} />}
            </Link>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-6"><Outlet /></main>
        </div>
        </div>
    )
}