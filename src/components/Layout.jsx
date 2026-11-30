import { useEffect, useState } from "react";
import { Link, NavLink, Outlet,useLocation  } from "react-router-dom";
import { Gamepad2 , Heart, Home, Menu, MessagwSquare , Moon, Music, Penline , Search , Sun, UserCircle , Users,  VolumeX , X } from 'lucide-react'
import { useApp } from '..src\store.jsx'
import { startMusic, stopMusic } from "..src\music.js";

const row = 'flex w-full items-center gap- rounded-lg px- py-2 font-display text-lg hover:bg-white/15'

export default function Layout() {
    const { theme, toggleTheme , musicOn , toggleMusic, user, wishList } = useApp()
    const [ open , setOpen ] = useState(false)
    const { pathname } = useLoacation()
    useEffect(() => setOpen(false) , [pathname])
    useEffect(() => {
        if(musicOn) startMusic()
        else stopMusic()
    }, [musicOn])
    const active = ({ isActive }) => `${row} ${isActive ? 'bg-white/20' : ''}`
    return (
    <div className="flex min-h-screen bg-parchment font-sans text-ink dark:bg-cellar dark:text-parchment">
        {open && <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)} />}
        <aside className={`fixed inset-y-0 left-0 z-40 w-60 border-r-2 border-ink bg-oak text-parchment transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 dark:bg-[#3a2019] ${open ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="flex h-16 items-center justify-between border-b-2 border-ink px-4">
            <Link to="/" className="flex items-center gap-2 font-display text-2xl font-bold"><img src="/logo.svg" alt="" className="h-10 w-10" /> TAVERN</Link>
            <button className="md:hidden" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav className="flex flex-col gap-1 p-3">
            <NavLink to="/search" className={active}><Search size={20} /> Search</NavLink>
            <NavLink to="/chat" className={active}><MessageSquare size={20} /> Chat</NavLink>
            <NavLink to="/reviews?tab=mine" className={active}><PenLine size={20} /> Review</NavLink>
            <button className={row} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />} Theme: {theme === 'dark' ? 'Dark' : 'Light'}</button>
            <button className={row} onClick={toggleMusic} aria-pressed={musicOn}>{musicOn ? <Music size={20} /> : <VolumeX size={20} />} Music: {musicOn ? 'On' : 'Off'}</button>
            <hr className="my-2 border-parchment/30" />
            <NavLink to="/" end className={active}><Home size={20} /> Home</NavLink>
            <NavLink to="/games" className={active}><Gamepad2 size={20} /> Games</NavLink>
            <NavLink to="/communities" className={active}><Users size={20} /> Communities</NavLink>
            <NavLink to="/wishlist" className={active}><Heart size={20} /> Wishlist ({wishlist.games.length + wishlist.merch.length})</NavLink>
            </nav>
        </aside>

        <div className="min-w-0 flex-1">
            <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b-2 border-ink bg-blood px-4 text-parchment">
            <button className="md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
            <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold md:hidden"><img src="/logo.svg" alt="" className="h-9 w-9" /> TAVERN</Link>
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