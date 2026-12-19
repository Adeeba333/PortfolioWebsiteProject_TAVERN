import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LogOut, UserCircle } from 'lucide-react'
import { useApp } from '../store.jsx'

export default function Profile() {
    const { user, updateProfile, logout } = useApp()
    const [name, setName] = useState(user?.name || '')
    const [saved, setSaved] = useState(false)

    if (!user) {
        return (
        <div className="card mx-auto max-w-md p-6 text-center">
            <UserCircle size={64} className="mx-auto" />
            <h1 className="h1 my-3">Welcome, traveller</h1>
            <div className="flex justify-center gap-3">
            <Link to="/auth" className="btn">Sign in</Link>
            <Link to="/auth?mode=register" className="btn btn-alt">Sign up</Link>
            </div>
        </div>
        )
    }

    const onPhoto = (e) => {
        const file = e.target.files[0]
        if (!file) return
        const img = new Image()
        img.onload = () => {
        const c = document.createElement('canvas')
        c.width = c.height = 128
        const s = Math.min(img.width, img.height)
        c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 128, 128)
        updateProfile({ photo: c.toDataURL('image/jpeg', 0.8) })
        URL.revokeObjectURL(img.src)
        }
        img.src = URL.createObjectURL(file)
    }

    const save = (e) => {
        e.preventDefault()
        updateProfile({ name: name.trim() || user.name })
        setSaved(true)
    }

    return (
        <div className="card mx-auto max-w-md p-6">
        <div className="mb-5 flex items-center gap-4">
            {user.photo
            ? <img src={user.photo} alt="Your profile" className="h-24 w-24 rounded-full border-2 border-oak object-cover" />
            : <UserCircle size={96} />}
            <label className="btn btn-alt cursor-pointer">Change photo<input type="file" accept="image/*" className="sr-only" onChange={onPhoto} /></label>
        </div>
        <form onSubmit={save} className="flex flex-col gap-3">
            <label>Name<input className="field mt-1" value={name} onChange={(e) => { setName(e.target.value); setSaved(false) }} /></label>
            <label>Email<input className="field mt-1 opacity-70" value={user.email} readOnly /></label>
            <div className="flex items-center gap-3">
            <button className="btn">Save</button>
            {saved && <span role="status">Saved</span>}
            <button type="button" className="btn btn-alt ml-auto" onClick={logout}><LogOut size={16} /> Sign out</button>
            </div>
        </form>
        </div>
    )
}