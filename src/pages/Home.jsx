import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { rawg } from '../api.js'
import { HOSTS, NEWS, SEED_REVIEWS } from '../data.js'
import { useApp, useLocal } from '../store.jsx'
import GameCard from '../components/GameCard.jsx'
import ReviewCard from '../components/ReviewCard.jsx'

const rand = (n) => Math.floor(Math.random() * n)
const makeRow = (g) => ({ key: crypto.randomUUID(), id: g.id, game: g.name, host: HOSTS[rand(HOSTS.length)], viewers: 5 + rand(60) })

function Section({ title, to, children }) {
    return (
        <section className="mb-10">
        <div className="mb-3 flex items-baseline justify-between">
            <h2 className="h2">{title}</h2>
            {to && <Link to={to} className="underline">See all</Link>}
        </div>
        {children}
        </section>
    )
    }

    export default function Home() {
    const { join } = useApp()
    const [games, setGames] = useState([])
    const [live, setLive] = useState([])
    const [reviews] = useLocal('tv-reviews', SEED_REVIEWS)

    useEffect(() => {
        rawg('/games', { ordering: '-added', page_size: 12 })
        .then((d) => { setGames(d.results); setLive(d.results.slice(0, 5).map(makeRow)) })
        .catch(() => {})
    }, [])

    // "Live" feed: every 6 seconds the oldest row leaves, a new one arrives, viewer counts drift.
    // This is simulated. Real live data needs a backend (WebSockets, Firebase, etc.).
    useEffect(() => {
        if (!games.length) return
        const t = setInterval(() => {
        setLive((l) => [...l.slice(1), makeRow(games[rand(games.length)])].map((r) => ({ ...r, viewers: Math.max(1, r.viewers + rand(7) - 3) })))
        }, 6000)
        return () => clearInterval(t)
    }, [games])

    return (
        <>
        <Section title="News">
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
            {NEWS.map((n) => (
                <article key={n.id} className="card min-w-64 snap-start rounded-3xl p-5">
                <p className="text-sm opacity-80">{n.tag}</p>
                <h3 className="font-display text-lg font-bold">{n.title}</h3>
                </article>
            ))}
            </div>
        </Section>

        <Section title="Live community" to="/communities">
            <ul className="card divide-y divide-oak/40 px-4">
            {live.length === 0 && <li className="py-3 opacity-70">The tavern is warming up...</li>}
            {live.map((r) => (
                <li key={r.key} className="flex items-center justify-between gap-3 py-2">
                <span><b>{r.host}</b> is live playing {r.game} <span className="opacity-70">({r.viewers} watching)</span></span>
                <Link to={`/community/${r.id}`} onClick={() => join({ id: r.id, name: r.game })} className="btn">Join</Link>
                </li>
            ))}
            </ul>
        </Section>

        <Section title="Browse" to="/games">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {games.slice(0, 8).map((g) => <GameCard key={g.id} game={g} />)}
            </div>
        </Section>

        <Section title="Review board" to="/reviews">
            <div className="grid gap-4 md:grid-cols-2">
            {reviews.slice(0, 4).map((r) => <ReviewCard key={r.id} r={r} />)}
            </div>
        </Section>
        </>
    )
}