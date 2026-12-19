import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search as SearchIcon } from 'lucide-react'
import { rawg } from '../api.js'
import GameCard from '../components/GameCard.jsx'
import WikiList from '../components/WikiList.jsx'

const CATS = ['Game', 'Community', 'Fandom', 'Character']

export default function Search() {
    const [cat, setCat] = useState('Game')
    const [q, setQ] = useState('')
    const [run, setRun] = useState(null) // the search that was submitted: { cat, q }
    const [games, setGames] = useState([])
    const [error, setError] = useState(false)

    const submit = (e) => {
        e.preventDefault()
        const term = q.trim()
        if (!term) return
        setRun({ cat, q: term })
        setError(false)
        if (cat === 'Game' || cat === 'Community') {
        rawg('/games', { search: term, page_size: 12 }).then((d) => setGames(d.results)).catch(() => setError(true))
        }
    }

    return (
        <>
        <h1 className="h1 mb-4">Search</h1>
        <form onSubmit={submit} className="mb-6 grid gap-3 sm:grid-cols-4">
            <select className="field" aria-label="Search in" value={cat} onChange={(e) => setCat(e.target.value)}>
            {CATS.map((c) => <option key={c}>{c}</option>)}
            </select>
            <input className="field sm:col-span-2" placeholder={`Search ${cat.toLowerCase()}s`} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search term" />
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