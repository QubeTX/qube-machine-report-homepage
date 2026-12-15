import { useCallback, useSyncExternalStore } from 'react'

export default function useMediaQuery(query) {
  const subscribe = useCallback(onChange => {
    const media = window.matchMedia(query)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [query])
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false)
}

// Keep the same reading layout when a phone rotates into landscape.
export function useMobileLayout() {
  return useMediaQuery('(max-width: 767px), (max-width: 960px) and (max-height: 500px) and (pointer: coarse)')
}
