import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../store.jsx'

export default function Auth() {
    const { login, register } = useApp()
    const navigate = useNavigate()
    const [params] = useSearchParams()
    const [mode, setMode] = useState(params.get('mode') === 'register' ? 'register' : 'login')
    const [error, setError] = useState('')

    const submit = (e) => {
        e.preventDefault()
        const f = new FormData(e.target)
        const err = mode === 'login'
        ? login(f.get('email'), f.get('password'))
        : register(f.get('name'), f.get('email'), f.get('password'))
        if (err) setError(err)
        else navigate('/profile')
    }

    return (
        <div className="card mx-auto max-w-md p-6">
        <h1 className="h1 mb-4">{mode === 'login' ? 'Sign in' : 'Sign up'}</h1>
        <form onSubmit={submit} className="flex flex-col gap-3">
            {mode === 'register' && <input className="field" name="name" placeholder="Name" aria-label="Name" required />}
            <input className="field" name="email" type="email" placeholder="Email" aria-label="Email" required />
            <input className="field" name="password" type="password" placeholder="Password" aria-label="Password" required />
            {error && <p role="alert" className="font-bold text-brick dark:text-ember">{error}</p>}
            <button className="btn justify-center">{mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </form>
        <button className="mt-4 underline" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError('') }}>
            {mode === 'login' ? 'No account yet? Sign up' : 'Already have an account? Sign in'}
        </button>
        <p className="mt-4 text-xs opacity-70">Demo accounts are stored in this browser only. Do not reuse a real password.</p>
        </div>
    )
}