import { createContext, useContext, useEffect, useState } from 'react'

const REPORTS_STORAGE_KEY = 'diagnoSphereReports'

const ReportsContext = createContext(null)

export const ReportsProvider = ({ children }) => {
  const [reports, setReports] = useState([])

  useEffect(() => {
    try {
      const stored = localStorage.getItem(REPORTS_STORAGE_KEY)
      if (stored) {
        setReports(JSON.parse(stored))
      }
    } catch {
      localStorage.removeItem(REPORTS_STORAGE_KEY)
    }
  }, [])

  const saveReports = (nextReports) => {
    setReports(nextReports)
    localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(nextReports))
  }

  const addReport = (report) => {
    const nextReports = [report, ...reports]
    saveReports(nextReports)
    return report
  }

  return (
    <ReportsContext.Provider value={{ reports, addReport }}>{children}</ReportsContext.Provider>
  )
}

export const useReports = () => useContext(ReportsContext)
