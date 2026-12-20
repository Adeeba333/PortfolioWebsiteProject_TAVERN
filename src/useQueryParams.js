import { useSearchParams } from 'react-router-dom'

export function useQueryParams() {
    const [params, setParams] = useSearchParams()
    const update = (changes) => {
        const next = new URLSearchParams(window.location.search)
        for (const [k, v] of Object.entries(changes)) {
        if (v) next.set(k, v)
        else next.delete(k)
        }
        setParams(next, { replace: true })
    }
    return [params, update]
}