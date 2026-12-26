import { useEffect, useState } from 'react'

// Custom hook: fetches JSON and tracks loading and error states
function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: '' })

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error(`Request failed (${response.status})`)
        const data = await response.json()
        setResult({ url, data, error: '' })
      } catch (err) {
        if (err.name !== 'AbortError') setResult({ url, data: null, error: err.message })
      }
    }

    load()
    return () => controller.abort() // cancel if the user leaves the page
  }, [url])

  const loading = result.url !== url
  return { data: loading ? null : result.data, error: loading ? '' : result.error, loading }
}

export default useFetch
