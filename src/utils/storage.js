const STORAGE_KEY = 'bidStudioBids'

export const getStoredBids = (fallbackData = []) => {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved ? JSON.parse(saved) : fallbackData
}

export const setStoredBids = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

export { STORAGE_KEY }