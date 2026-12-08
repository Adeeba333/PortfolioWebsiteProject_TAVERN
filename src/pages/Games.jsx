import { useEffect, useState } from "react";
import {ChevronLeft, ChevronRight, Search} from 'lucide-react'
import { rawg } from '../api.js'
import GameCard from "../components/GameCard.jsx"

const PLATFORMS = [['' , 'All platforms'], ['4', 'PC'], ['187', 'PlayStation 5'], ['186', 'Xbox Series S/X'], ['7', 'Nintendo Switch']]
const ORDER = [['-added', 'Newest'], ['-rating', 'Highest rated'], ['-released', 'Recently released'], ['-metacritic', 'Metacritic score'], ['name', 'Alphabetical']]
export default function Games() {
    const [q, setQ] = useState('')
    const [debouncedQ, setDebouncedQ] = useState('')
    const [platform, setPlatform] = useState('')
    const [genre, setGenre] = useState('')
    const [genres, setGenres] = useState([])
    const [order, setOrder] = useState('-added')
    const [page, setPage] = useState(1)
    const [data, setData] = useState({results: []})
    const [status, setStatus] = useState('loading')

    useEffect(() => { rawg('/genres').then((d) => setGenres(d.results)).catch(()=> {}) }, [])
    useEffect(() => {
        const t = setTimeout(() => setDebouncedQ(q.trim()), 400)
        return () => clearTimeout(t)
    }, [q])
    useEffect(() => {
        const ctrl = new AbortController()
        setStatus('loading')
        rawg('/games', {search: debounced, genres: genre, platform: platform, ordering: order, page, page_size: 20}, ctrl.signal)
            .then((d) => { setData(d); setStatus('success') })
            .catch((e) => e.name !== 'AbortError' && setStatus('error'))
        return () => ctrl.abort()
    }, [debounced, genre, platform, order, page])
    const pick = (setter) => (e) => { setter(e.target.value); setPage(1) }
    return (
        <>
            <h1 className="h1 mb-4">Browse games</h1>
            <label className="relative mb-3 block">
                <span className="sr-only">Search games</span>
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" size={18} />
                <input className="field pl-10" placeholder="Search games" value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} />
            </label>
            <div className="mb-6 grid gap-3 sm:grid-cols-3">
                <select className="field" aria-label="Genre" value={genre} onChange={pick(setGenre)}>
                    <option value="">All genres</option>
                    {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
                <select className="field" aria-label="Platform" value={platform} onChange={pick(setPlatform)}>
                    {PLATFORMS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
                <select className="field" aria-label="Sort by" value={order} onChange={pick(setOrder)}>
                    {ORDER.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
            </div>
            {status === 'error' && <p className="py-10 text-center">Could not reach RAWG. Check that VITE_RAWG_KEY is set in your .env file, then restart the dev server.</p>}
            {status === 'loading' && <p className="py-10 text-center opacity-70">Loading games...</p>}
            {status === 'ok' && data.results.length === 0 && <p className="py-10 text-center">No games match those filters.</p>}
            {status === 'ok' && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {data.results.map((g) => <GameCard key={g.id} game={g} />)}
                </div>
            )}
            <div className="mt-8 flex items-center justify-center gap-4">
                <button className="btn" disabled={page === 1} onClick={() => setPage((p) => p - 1)}><ChevronLeft size={16} /> Prev</button>
                <span className="font-display">Page {page}</span>
                <button className="btn" disabled={!data.next} onClick={() => setPage((p) => p + 1)}>Next <ChevronRight size={16} /></button>
            </div>
        </>
    )
}