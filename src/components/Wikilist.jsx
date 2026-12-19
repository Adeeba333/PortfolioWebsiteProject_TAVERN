import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import GameCard from '../components/GameCard.jsx'
import { useApp } from '../store.jsx'

export default function Wishlist() {
    const { wishlist, toggleMerch, user } = useApp()
    return (
        <>
        <h1 className="h1">Wishlist</h1>
        {!user && <p className="mb-4 text-sm opacity-80">You are browsing as a guest. <Link to="/auth" className="underline">Sign in</Link> to keep a list under your account.</p>}

        <section className="my-6">
            <h2 className="h2 mb-3">Games</h2>
            {wishlist.games.length === 0
            ? <p>No games saved. Tap the heart on any game in <Link to="/games" className="underline">Browse</Link>.</p>
            : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{wishlist.games.map((g) => <GameCard key={g.id} game={g} />)}</div>}
        </section>

        <section className="my-6">
            <h2 className="h2 mb-3">Merch</h2>
            {wishlist.merch.length === 0
            ? <p>No merch saved. Open a game and pick the Merch tab.</p>
            : (
                <ul className="grid gap-3 sm:grid-cols-2">
                {wishlist.merch.map((m) => (
                    <li key={m.id} className="card flex items-center justify-between gap-3 p-4">
                    <span><Link to={`/game/${m.gameId}`} className="font-display font-bold underline">{m.name}</Link> <span className="opacity-80">{m.price}</span></span>
                    <button onClick={() => toggleMerch(m)} aria-label={`Remove ${m.name}`}><Trash2 size={18} /></button>
                    </li>
                ))}
                </ul>
            )}
        </section>
        </>
    )
}