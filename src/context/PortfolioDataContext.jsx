import { createContext, useContext } from 'react'
import { usePortfolioData } from '../hooks/usePortfolioData'

const PortfolioDataContext = createContext(null)

export function PortfolioDataProvider({ children }) {
  const portfolioData = usePortfolioData()

  return (
    <PortfolioDataContext.Provider value={portfolioData}>
      {children}
    </PortfolioDataContext.Provider>
  )
}

/**
 * Convenience hook — consume portfolio data from any component.
 *
 * Returns:
 *   profile, stats, socials, skillGroups, orbitIcons,
 *   projects, experience, loading, error
 */
export function usePortfolioDataContext() {
  const ctx = useContext(PortfolioDataContext)
  if (!ctx) {
    throw new Error('usePortfolioDataContext must be used within PortfolioDataProvider')
  }
  return ctx
}
