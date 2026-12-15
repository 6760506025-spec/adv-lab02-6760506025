import { createContext, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

const initialItems = [
  { id: 1, title: 'Component Architecture', category: 'React', owner: 'บาฮารี' },
  { id: 2, title: 'Custom Hook', category: 'Hooks', owner: 'บาฮารี' },
  { id: 3, title: 'Form Validation', category: 'UX', owner: 'บาฮารี' },
]

export function AppProvider({ children }) {
  const [items, setItems] = useState(initialItems)
  const [status, setStatus] = useState('ready')

  const addItem = async (item) => {
    setStatus('loading')
    await new Promise((resolve) => setTimeout(resolve, 450))
    if (item.title.toLowerCase() === 'error') {
      setStatus('error')
      return false
    }
    setItems((current) => [...current, { ...item, id: Date.now() }])
    setStatus('ready')
    return true
  }

  const clearItems = () => setItems([])
  const value = useMemo(
    () => ({ items, status, addItem, clearItems }),
    [items, status],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useAppContext must be used inside AppProvider')
  return value
}
