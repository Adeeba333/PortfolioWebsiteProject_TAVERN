import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ImagePlus, Search, X } from 'lucide-react'
import { SEED_REVIEWS, TAGS } from '../data.js'
import { useApp, useLocal } from '../store.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import { resizeImage } from '../utils.js'
import { useQueryParams } from '../useQueryParams.js'

const MAX_PHOTOS = 3

export default function Reviews() {
    const { user } = useApp()
    const [reviews, setReviews] = useLocal('tv-reviews', SEED_REVIEWS)
    const [params, update] = useQueryParams()
    const mine = params.get('tab') === 'mine'
    const q = params.get('q') || ''
    const tagFilter = params.get('tag') || ''
    const preset = params.get('subject') || ''
    const [form, setForm] = useState({ tag: preset ? 'Game' : '', subject: preset, rating: '5', text: '', images: [] })
    const [photoError, setPhotoError] = useState('')
    const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

    const submit = (e) => {
        e.preventDefault()
        const next = [{ id: crypto.randomUUID(), uid: user.id, author: user.name, tag: form.tag, subject: form.subject.trim(), rating: Number(form.rating), text: form.text.trim(), images: form.images, at: Date.now() }, ...reviews]
        try { localStorage.setItem('tv-reviews', JSON.stringify(next)) } catch {
        setPhotoError('Browser storage is full. Remove a screenshot or delete an old review, then try again.')
        return
        }
        setReviews(next)
        setPhotoError('')
        setForm({ tag: '', subject: '', rating: '5', text: '', images: [] })
    }

    const addPhotos = async (e) => {
        const files = Array.from(e.target.files).slice(0, MAX_PHOTOS - form.images.length)
        e.target.value = ''
        setPhotoError('')
        try {
        const imgs = await Promise.all(files.map((f) => resizeImage(f)))
        setForm((f) => ({ ...f, images: [...f.images, ...imgs].slice(0, MAX_PHOTOS) }))
        } catch {
        setPhotoError('One of those files could not be read as an image.')
        }
    }
    const removePhoto = (i) => setForm((f) => ({ ...f, images: f.images.filter((_, j) => j !== i) }))

    const list = reviews.filter((r) =>
        (!mine || r.uid === user?.id) &&
        (!tagFilter || r.tag === tagFilter) &&
        (!q || `${r.subject} ${r.text} ${r.author}`.toLowerCase().includes(q.toLowerCase())))

    return (
        <>
        <h1 className="h1 mb-4">Reviews</h1>

        <section className="card mb-6 p-4">
            <h2 className="h2 mb-3">Write a review</h2>
            {!user ? <p><Link to="/auth" className="underline">Sign in</Link> to write a review.</p> : (
            <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
                <select className="field" aria-label="Tag" value={form.tag} onChange={set('tag')} required>
                <option value="">Select a tag</option>
                {TAGS.map((t) => <option key={t}>{t}</option>)}
                </select>
                <input className="field" placeholder="What are you reviewing?" value={form.subject} onChange={set('subject')} required />
                <select className="field" aria-label="Rating" value={form.rating} onChange={set('rating')}>
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
                </select>
                <textarea className="field sm:col-span-2" rows="3" placeholder="Your review" value={form.text} onChange={set('text')} required />
                <div className="sm:col-span-2">
                <label className="btn btn-alt cursor-pointer">
                    <ImagePlus size={16} /> Add screenshots ({form.images.length}/{MAX_PHOTOS})
                    <input type="file" accept="image/*" multiple className="sr-only" onChange={addPhotos} disabled={form.images.length >= MAX_PHOTOS} />
                </label>
                {photoError && <p role="alert" className="mt-2 font-bold text-brick dark:text-ember">{photoError}</p>}
                <div className="mt-3 flex flex-wrap gap-3">
                    {form.images.map((src, i) => (
                    <div key={i} className="relative">
                        <img src={src} alt={`Screenshot ${i + 1} preview`} className="h-20 w-32 rounded-lg border-2 border-oak object-cover" />
                        <button type="button" onClick={() => removePhoto(i)} aria-label={`Remove screenshot ${i + 1}`} className="absolute -right-2 -top-2 rounded-full bg-brick p-0.5 text-white"><X size={14} /></button>
                    </div>
                    ))}
                </div>
                </div>
                <button className="btn justify-center sm:col-span-2">Post review</button>
            </form>
            )}
        </section>

        <div className="mb-4 flex flex-wrap gap-2">
            <button className={`btn ${mine ? 'btn-alt' : ''}`} onClick={() => update({ tab: '' })}>All reviews</button>
            <button className={`btn ${mine ? '' : 'btn-alt'}`} onClick={() => update({ tab: 'mine' })}>My reviews</button>
        </div>
        <div className="mb-4 grid gap-3 sm:grid-cols-3">
            <label className="relative sm:col-span-2">
            <span className="sr-only">Search reviews</span>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 opacity-60" size={18} />
            <input className="field pl-10" placeholder="Search reviews" value={q} onChange={(e) => update({ q: e.target.value })} />
            </label>
            <select className="field" aria-label="Filter by tag" value={tagFilter} onChange={(e) => update({ tag: e.target.value })}>
            <option value="">All tags</option>
            {TAGS.map((t) => <option key={t}>{t}</option>)}
            </select>
        </div>

        {mine && !user && <p>Sign in to see your own reviews.</p>}
        {list.length === 0 && (!mine || user) && <p>No reviews found.</p>}
        <div className="grid gap-4 md:grid-cols-2">
            {list.map((r) => <ReviewCard key={r.id} r={r} onDelete={r.uid === user?.id ? () => setReviews(reviews.filter((x) => x.id !== r.id)) : undefined} />)}
        </div>
        </>
    )
}