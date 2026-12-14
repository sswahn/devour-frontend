import { useEffect } from 'react'

const schedule = (fn, timeout) => {
  return window.requestIdleCallback?.(fn, { timeout }) ?? setTimeout(fn, timeout)
}

const cleanup = id => {
  window.cancelIdleCallback?.(id) ?? clearTimeout(id)
}

function usePrefetch(loader, timeout = 2000) {
  useEffect(() => {
    if (!loader) {
      return
    }
    const id = schedule(loader, timeout)
    return () => {
      cleanup(id)
    }
  }, [loader, timeout])
}

export default usePrefetch
