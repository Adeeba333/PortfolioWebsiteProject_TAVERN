import { useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { wiki } from '../api.js'

export default function WikiList({ query }) {
    const [items, setItems] = useState(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        const ctrl = new AbortController()
        setItems(null); setError(false)
        wiki(query, ctrl.signal).then(setItems).catch((e) => e.name !== 'AbortError' && setError(true))
        return () => ctrl.abort()
    }, [query])

    if (error) return <p>Could not reach Wikipedia. Check your connection and try again.</p>
    if (!items) return <p className="opacity-70">Searching Wikipedia...</p>
    if (!items.length) return <p>No Wikipedia pages found.</p>
    return (
        <ul className="grid gap-3 md:grid-cols-2">
        {items.map((i) => (
            <li key={i.url} className="card p-4">
            <a href={i.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-display font-bold underline">{i.title} <ExternalLink size={14} /></a>
            <p className="mt-1 text-sm">{i.snippet}...</p>
            </li>
        ))}
        </ul>
    )
}