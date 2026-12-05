import { useEffect, useState } from "react"

function readHash(): string {
  return window.location.hash.slice(1)
}

/** The current #hash (without "#"), kept in sync with back/forward. */
export function useHashRoute(): string {
  const [hash, setHash] = useState<string>(readHash)
  useEffect(() => {
    const update = (): void => setHash(readHash())
    window.addEventListener("hashchange", update)
    return () => window.removeEventListener("hashchange", update)
  }, [])
  return hash
}
