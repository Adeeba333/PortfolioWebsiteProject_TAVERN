import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { rawg } from '../api.js'
import { useApp, useLocal } from '../store.jsx'

export function Communities() {
    const { join, joined } = useApp()
    const [games, setGames] = useState([])
    const [error, setError] = useState(false)
    useEffect(() => { rawg('/games', { ordering: '-added', page_size: 20 }).then((d) => setGames(d.results)).catch(() => setError(true)) }, [])

    return (
        <>
        <h1 className="h1 mb-4">Communities</h1>
        {error && <p>Could not load communities. Check your RAWG key.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((g) => (
            <article key={g.id} className="card overflow-hidden">
                {g.background_image && <img src={g.background_image} alt="" loading="lazy" className="h-28 w-full object-cover" />}
                <div className="flex items-center justify-between gap-2 p-3">
                <h2 className="font-display font-bold leading-tight">{g.name}</h2>
                <Link to={`/community/${g.id}`} onClick={() => join({ id: g.id, name: g.name })} className="btn shrink-0">{joined.some((c) => c.id === g.id) ? 'Open' : 'Join'}</Link>
                </div>
            </article>
            ))}
        </div>
        </>
    )
}

function Board({ id }) {
    const { user, join, leave, joined } = useApp()
    const [name, setName] = useState('')
    const [msgs, setMsgs] = useLocal(`tv-chat-${id}`, [])
    const [text, setText] = useState('')
    const isMember = joined.some((c) => String(c.id) === id)

    useEffect(() => { rawg(`/games/${id}`).then((g) => setName(g.name)).catch(() => setName('Community')) }, [id])

    const send = (e) => {
        e.preventDefault()
        if (!text.trim()) return
        setMsgs([...msgs, { id: crypto.randomUUID(), author: user.name, text: text.trim(), at: Date.now() }])
        setText('')
    }

    return (
        <div className="mx-auto max-w-2xl">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h1 className="h1">{name} tavern</h1>
            <button className="btn btn-alt" onClick={() => (isMember ? leave(Number(id)) : join({ id: Number(id), name }))}>{isMember ? 'Leave' : 'Join'}</button>
        </div>
        <ul className="card mb-4 flex max-h-96 min-h-40 flex-col gap-3 overflow-y-auto p-4">
            {msgs.length === 0 && <li className="opacity-70">No messages yet. Say hello.</li>}
            {msgs.map((m) => (
            <li key={m.id}><b className="font-display">{m.author}</b> <span className="text-sm opacity-70">{new Date(m.at).toLocaleTimeString()}</span><br />{m.text}</li>
            ))}
        </ul>
        {user ? (
            <form onSubmit={send} className="flex gap-2">
            <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="Write a message" aria-label="Message" />
            <button className="btn">Send</button>
            </form>
        ) : <p><Link to="/auth" className="underline">Sign in</Link> to chat.</p>}
        <p className="mt-3 text-xs opacity-70">Messages are saved in this browser only. A real shared chat needs a backend.</p>
        </div>
    )
}

export function Chatboard() {
    const { id } = useParams()
    return <Board key={id} id={id} />
}

export function MyChats() {
    const { joined } = useApp()
    return (
        <>
        <h1 className="h1 mb-4">Your chatboards</h1>
        {joined.length === 0
            ? <p>You have not joined any yet. Press Join on the <Link to="/" className="underline">live community</Link> list or visit <Link to="/communities" className="underline">Communities</Link>.</p>
            : <ul className="grid gap-3 sm:grid-cols-2">{joined.map((c) => <li key={c.id}><Link to={`/community/${c.id}`} className="card block p-4 font-display font-bold hover:underline">{c.name} tavern</Link></li>)}</ul>}
        </>
    )
}