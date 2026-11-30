import { createContext, useContext, useEffect, useState } from "react";

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

export function useLocal(key, init) {
    const [value, setValue] = useState(() => {
        try {
        const saved = localStorage.getItem(key)
        return saved === null ? init : JSON.parse(saved)
        } catch {
        return init
        }
    })
    useEffect(() => {
        try {
        localStorage.setItem(key, JSON.stringify(value))
        } catch {}
    }, [key, value])
    return [value, setValue]
    }

    const EMPTY = { games: [], merch: [] }

    export function AppProvider({ children }) {
    const [theme, setTheme] = useLocal('tv-theme', 'dark')
    const [musicOn, setMusicOn] = useLocal('tv-music', true)
    const [users, setUsers] = useLocal('tv-users', [])
    const [uid, setUid] = useLocal('tv-session', null)
    const [wishes, setWishes] = useLocal('tv-wishes', {})
    const [joinedAll, setJoinedAll] = useLocal('tv-joined', {})

    const user = users.find((u) => u.id === uid) || null
    const key = uid || 'guest'
    const wishlist = wishes[key] || EMPTY
    const joined = joinedAll[key] || []

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
    const toggleMusic = () => setMusicOn((m) => !m)

    const toggle = (kind, item) => setWishes((all) => {
        const cur = all[key] || EMPTY
        const has = cur[kind].some((x) => x.id === item.id)
        return { ...all, [key]: { ...cur, [kind]: has ? cur[kind].filter((x) => x.id !== item.id) : [...cur[kind], item] } }
    })

    const toggleWish = (g) => toggle('games', { id: g.id, name: g.name, background_image: g.background_image, rating: g.rating, released: g.released })
    const toggleMerch = (m) => toggle('merch', m)

    const join = (c) => setJoinedAll((all) => {
        const cur = all[key] || []
        return cur.some((x) => x.id === c.id) ? all : { ...all, [key]: [...cur, { id: c.id, name: c.name }] }
    })

    const leave = (id) => setJoinedAll((all) => ({ ...all, [key]: (all[key] || []).filter((x) => x.id !== id) }))

    const register = (name, email, password) => {
        const mail = email.trim().toLowerCase()
        if (users.some((u) => u.email === mail)) return 'That email already has an account.'
        if (password.length < 8) return 'Use a password with at least 8 characters.'
        const u = { id: crypto.randomUUID(), name: name.trim(), email: mail, password, photo: '', joined: new Date().toISOString() }
        setUsers([...users, u])
        setUid(u.id)
        return null
    }

    const login = (email, password) => {
        const u = users.find((x) => x.email === email.trim().toLowerCase() && x.password === password)
        if (!u) return 'Email or password is incorrect.'
        setUid(u.id)
        return null
    }

    const logout = () => setUid(null)
    const updateProfile = (patch) => setUsers((us) => us.map((u) => (u.id === uid ? { ...u, ...patch } : u)))

    return (
        <Ctx.Provider value={{ theme, toggleTheme, musicOn, toggleMusic, user, register, login, logout, updateProfile, wishlist, toggleWish, toggleMerch, joined, join, leave }}>
        {children}
        </Ctx.Provider>
    )
}