import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { rawg } from '../api.js'
import { useQueryParams } from '../useQueryParams.js'
import GameCard from '../components/GameCard.jsx'

const PLATFORMS = [['', 'All platforms'], ['4', 'PC'], ['187', 'PlayStation 5'], ['186', 'Xbox Series X/S'], ['7', 'Nintendo Switch']]
const ORDER = [['-added', 'Most popular'], ['-rating', 'Top rated'], ['-released', 'Newest'], ['name', 'A to Z']]

export default function Games() {
    const [params, update] = useQueryParams()
    const q = params.get('q') || ''
    const genre = params.get('genre') || ''
    const platform = params.get('platform') || ''
    const order = params.get('order') || '-added'
    const page = Math.max(1, parseInt(params.get('page'), 10) || 1)

    const [input, setInput] = useState(q)
    const [genres, setGenres] = useState([])
    const [data, setData] = useState({ results: [] })
    const [status, setStatus] = useState('loading')

    useEffect(() => { rawg('/genres').then((d) => setGenres(d.results)).catch(() => {}) }, [])

    useEffect(() => {
        const t = setTimeout(() => {
        if (input.trim() !== q) update({ q: input.trim(), page: '' })
        }, 400)
        return () => clearTimeout(t)
    }, [input])

    useEffect(() => {
        if (q !== input.trim()) setInput(q)
    }, [q])

    useEffect(() => {
        const ctrl = new AbortController()
        setStatus('loading')
        rawg('/games', { search: q, genres: genre, platforms: platform, ordering: order, page, page_size: 20 }, ctrl.signal)
        .then((d) => { setData(d); setStatus('ok') })
        .catch((e) => { if (e.name !== 'AbortError') setStatus('error') })
        return () => ctrl.abort()
    }, [q, genre, platform, order, page])

    const pick = (name) => (e) => update({ [name]: e.target.value, page: '' })

    return (
        <>
        <h1 className="h1 mb-4">Browse games</h1>
        <label className="relative mb-3 block">
            <span className="sr-only">Search games</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" size={18} />
            <input className="field pl-10" placeholder="Search games" value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
            <select className="field" aria-label="Genre" value={genre} onChange={pick('genre')}>
            <option value="">All genres</option>
            {genres.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
            </select>
            <select className="field" aria-label="Platform" value={platform} onChange={pick('platform')}>
            {PLATFORMS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <select className="field" aria-label="Sort by" value={order} onChange={pick('order')}>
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
            <button className="btn" disabled={page === 1} onClick={() => update({ page: page - 1 > 1 ? String(page - 1) : '' })}><ChevronLeft size={16} /> Prev</button>
            <span className="font-display">Page {page}</span>
            <button className="btn" disabled={!data.next} onClick={() => update({ page: String(page + 1) })}>Next <ChevronRight size={16} /></button>
        </div>
        </>
    )
}