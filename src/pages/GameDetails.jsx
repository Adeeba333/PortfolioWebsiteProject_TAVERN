import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, Star } from 'lucide-react'
import { rawg } from '../api.js'
import { gameNews, merchFor, SEED_REVIEWS } from '../data.js'
import { useApp, useLocal } from '../store.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import WikiList from '../components/WikiList.jsx'

const TABS = ['Overview', 'Community', 'Characters', 'News', 'Reviews', 'Merch']

export default function GameDetails() {
    const { id } = useParams()
    const { wishlist, toggleWish, toggleMerch, join, joined } = useApp()
    const [reviews] = useLocal('tv-reviews', SEED_REVIEWS)
    const [game, setGame] = useState(null)
    const [shots, setShots] = useState([])
    const [tab, setTab] = useState('Overview')
    const [error, setError] = useState(false)

    useEffect(() => {
        setGame(null); setError(false); setTab('Overview')
        Promise.all([rawg(`/games/${id}`), rawg(`/games/${id}/screenshots`)])
        .then(([g, s]) => { setGame(g); setShots(s.results) })
        .catch(() => setError(true))
    }, [id])

    if (error) return <p className="py-20 text-center">Could not load this game. Go back and try another one.</p>
    if (!game) return <p className="py-20 text-center opacity-70">Loading game...</p>

    const saved = wishlist.games.some((g) => g.id === game.id)
    const inTavern = joined.some((c) => c.id === game.id)
    const gameReviews = reviews.filter((r) => r.subject.toLowerCase() === game.name.toLowerCase())
    const facts = [
        ['Released', game.released], ['Metacritic', game.metacritic],
        ['Genres', game.genres?.map((g) => g.name).join(', ')],
        ['Platforms', game.platforms?.map((p) => p.platform.name).join(', ')],
        ['Developers', game.developers?.map((d) => d.name).join(', ')],
    ]

    return (
        <>
        <Link to="/games" className="mb-4 inline-flex items-center gap-1 underline"><ArrowLeft size={16} /> All games</Link>
        <div className="card overflow-hidden">
            {game.background_image && <img src={game.background_image} alt="" className="h-56 w-full object-cover sm:h-72" />}
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
                <h1 className="h1">{game.name}</h1>
                <p className="flex items-center gap-1 text-sm"><Star size={14} /> {game.rating} from {game.ratings_count} ratings</p>
            </div>
            <button className="btn" onClick={() => toggleWish(game)} aria-pressed={saved}>
                <Heart size={16} className={saved ? 'fill-current' : ''} /> {saved ? 'On wishlist' : 'Add to wishlist'}
            </button>
            </div>
        </div>

        <div role="tablist" className="my-5 flex flex-wrap gap-2">
            {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`btn ${tab === t ? '' : 'btn-alt'}`}>{t}</button>
            ))}
        </div>

        {tab === 'Overview' && (
            <>
            <p className="max-w-prose leading-relaxed">{game.description_raw?.slice(0, 800)}{game.description_raw?.length > 800 && '...'}</p>
            <dl className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {facts.map(([k, v]) => v ? <div key={k}><dt className="font-display text-sm opacity-80">{k}</dt><dd>{v}</dd></div> : null)}
            </dl>
            {shots.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
                {shots.map((s) => (
                    <a key={s.id} href={s.image} target="_blank" rel="noreferrer" aria-label="Open screenshot full size">
                    <img src={s.image} alt="Game screenshot" loading="lazy" className="aspect-video w-full rounded-lg border-2 border-oak object-cover" />
                    </a>
                ))}
                </div>
            )}
            </>
        )}

        {tab === 'Community' && (
            <div className="card p-5">
            <h2 className="h2">The {game.name} tavern</h2>
            <p className="my-2">Chat with other players on the community board.</p>
            <Link to={`/community/${game.id}`} onClick={() => join({ id: game.id, name: game.name })} className="btn">{inTavern ? 'Open chatboard' : 'Join community'}</Link>
            </div>
        )}

        {tab === 'Characters' && <WikiList query={`${game.name} video game characters`} />}

        {tab === 'News' && (
            <div className="grid gap-4 md:grid-cols-3">
            {gameNews(game).map((n) => <article key={n.id} className="card p-4"><p className="text-sm opacity-80">{n.tag}</p><h3 className="font-display font-bold">{n.title}</h3></article>)}
            </div>
        )}

        {tab === 'Reviews' && (
            <>
            <Link to={`/reviews?subject=${encodeURIComponent(game.name)}`} className="btn mb-4">Write a review</Link>
            {gameReviews.length === 0 && <p>No reviews for this game yet. Be the first.</p>}
            <div className="grid gap-4 md:grid-cols-2">{gameReviews.map((r) => <ReviewCard key={r.id} r={r} />)}</div>
            </>
        )}

        {tab === 'Merch' && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {merchFor(game).map((m) => {
                const has = wishlist.merch.some((x) => x.id === m.id)
                return (
                <article key={m.id} className="card flex flex-col gap-2 p-4">
                    <h3 className="font-display font-bold">{m.name}</h3>
                    <p>{m.price}</p>
                    <button className="btn btn-alt mt-auto" onClick={() => toggleMerch(m)} aria-pressed={has}><Heart size={16} className={has ? 'fill-current' : ''} /> {has ? 'Saved' : 'Wishlist'}</button>
                </article>
                )
            })}
            </div>
        )}
        </>
    )
}