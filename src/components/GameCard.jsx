import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'
import { useApp } from '../store.jsx'

export default function GameCard({ game }) {
    const { wishlist, toggleWish } = useApp()
    const saved = wishlist.games.some((g) => g.id === game.id)
    return (
        <article className="card flex flex-col overflow-hidden">
        <Link to={`/game/${game.id}`} tabIndex={-1} aria-hidden="true">
            {game.background_image
            ? <img src={game.background_image} alt="" loading="lazy" className="h-36 w-full object-cover" />
            : <div className="h-36 bg-oak/40" />}
        </Link>
        <div className="flex grow flex-col gap-1 p-3">
            <Link to={`/game/${game.id}`} className="font-display font-bold leading-tight hover:underline">{game.name}</Link>
            {game.genres && <p className="text-sm opacity-80">{game.genres.slice(0, 2).map((g) => g.name).join(', ')}</p>}
            <div className="mt-auto flex items-center justify-between pt-2 text-sm">
            <span className="flex items-center gap-1"><Star size={14} /> {game.rating || 'n/a'}</span>
            <span>{game.released?.slice(0, 4)}</span>
            <button onClick={() => toggleWish(game)} aria-pressed={saved} aria-label={saved ? `Remove ${game.name} from wishlist` : `Add ${game.name} to wishlist`}>
                <Heart size={20} className={saved ? 'fill-brick text-brick' : ''} />
            </button>
            </div>
        </div>
        </article>
    )
}