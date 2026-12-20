import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { rawg } from '../api.js'
import { useQueryParams } from '../useQueryParams.js'
import GameCard from '../components/GameCard.jsx'
import WikiList from '../components/Wikilist.jsx'

const CATS = ['Game', 'Community', 'Fandom', 'Character']

export default function Search() {
    const [params, update] = useQueryParams()
    const rawCat = params.get('cat')
    const cat = CATS.includes(rawCat) ? rawCat : 'Game'
    const term = params.get('q') || ''
    const run = term ? { cat, q: term } : null

    const [catInput, setCatInput] = useState(cat)
    const [input, setInput] = useState(term)
    const [games, setGames] = useState([])
    const [error, setError] = useState(false)

    // Back button, shared link or refresh: copy the address into the form.
    useEffect(() => {
        setCatInput(cat)
        setInput(term)
    }, [cat, term])

    useEffect(() => {
        if (!term || (cat !== 'Game' && cat !== 'Community')) return
        const ctrl = new AbortController()
        setError(false)
        rawg('/games', { search: term, page_size: 12 }, ctrl.signal)
        .then((d) => setGames(d.results))
        .catch((e) => { if (e.name !== 'AbortError') setError(true) })
        return () => ctrl.abort()
    }, [cat, term])

    const submit = (e) => {
        e.preventDefault()
        const t = input.trim()
        if (!t) return
        update({ cat: catInput, q: t })
    }

    return (
        <>
        <h1 className="h1 mb-4">Search</h1>
        <form onSubmit={submit} className="mb-6 grid gap-3 sm:grid-cols-4">
            <select className="field" aria-label="Search in" value={catInput} onChange={(e) => setCatInput(e.target.value)}>
            {CATS.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className="field sm:col-span-2" placeholder={`Search ${catInput.toLowerCase()}s`} value={input} onChange={(e) => setInput(e.target.value)} aria-label="Search term" />
            <button className="btn justify-center"><SearchIcon size={16} /> Search</button>
        </form>

        {!run && <p className="opacity-80">Pick what to look for, type a name and press Search.</p>}
        {error && <p>Search failed. Check your RAWG key and connection.</p>}
        {run?.cat === 'Game' && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{games.map((g) => <GameCard key={g.id} game={g} />)}</div>}
        {run?.cat === 'Community' && (
            <ul className="grid gap-3 sm:grid-cols-2">
            {games.map((g) => <li key={g.id}><Link to={`/community/${g.id}`} className="card block p-4 font-display font-bold hover:underline">{g.name} tavern</Link></li>)}
            </ul>
        )}
        {run?.cat === 'Fandom' && <WikiList query={`${run.q} fandom`} />}
        {run?.cat === 'Character' && <WikiList query={`${run.q} fictional character`} />}
        </>
    )
}