import { useEffect, useState } from "react"

// ponytail: one page, four panels — location.hash is the whole router
export const useHash = () => {
  const [hash, setHash] = useState(() => location.hash.slice(1))

  useEffect(() => {
    const onHashChange = () => setHash(location.hash.slice(1))
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  return hash
}
