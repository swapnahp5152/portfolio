import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const checkMobile = () => window.innerWidth < MOBILE_BREAKPOINT;
    
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(checkMobile())
    }
    mql.addEventListener("change", onChange)
    // Avoid setting state synchronously right away inside the effect
    // Instead use a microtask to schedule it immediately after
    Promise.resolve().then(() => setIsMobile(checkMobile()));
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
