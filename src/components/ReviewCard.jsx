import { useState } from 'react'
import { Star, Trash2, X } from 'lucide-react'

export default function ReviewCard({ r, onDelete }) {
    const [big, setBig] = useState(null)
    return (
        <article className="card p-4">
        <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-brick px-2 py-0.5 font-display text-xs text-white">{r.tag}</span>
            <span className="font-display">{r.subject}</span>
            <span className="ml-auto flex items-center gap-1"><Star size={14} /> {r.rating}/5</span>
        </div>
        <p className="my-2">{r.text}</p>
        {r.images?.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
            {r.images.map((src, i) => (
                <button key={i} onClick={() => setBig(src)} aria-label={`Open screenshot ${i + 1} full size`}>
                <img src={src} alt={`Screenshot ${i + 1} for ${r.subject}`} className="h-20 w-32 rounded-lg border-2 border-oak object-cover" />
                </button>
            ))}
            </div>
        )}
        <div className="flex items-center text-sm opacity-80">
            <span>{r.author}, {new Date(r.at).toLocaleDateString()}</span>
            {onDelete && <button onClick={onDelete} className="ml-auto flex items-center gap-1" aria-label="Delete review"><Trash2 size={14} /> Delete</button>}
        </div>
        {big && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setBig(null)}>
            <button className="absolute right-4 top-4 text-white" aria-label="Close screenshot"><X size={28} /></button>
            <img src={big} alt="Screenshot, full size" className="max-h-full max-w-full" />
            </div>
        )}
        </article>
    )
}