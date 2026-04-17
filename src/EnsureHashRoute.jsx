import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

/** Empty hash → `#/` so the router can apply the default redirect. */
export default function EnsureHashRoute() {
  const navigate = useNavigate()
  useEffect(() => {
    const h = window.location.hash
    if (h === '' || h === '#') {
      navigate('/', { replace: true })
    }
  }, [navigate])
  return null
}
