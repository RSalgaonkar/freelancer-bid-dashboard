import { createContext, useContext, useMemo, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bidStudioUser')
    return saved ? JSON.parse(saved) : null
  })

  const login = (email, password) => {
    if (email === 'admin@bidstudio.com' && password === '123456') {
      const loggedInUser = { name: 'Admin User', email }
      setUser(loggedInUser)
      localStorage.setItem('bidStudioUser', JSON.stringify(loggedInUser))
      return { success: true }
    }

    return { success: false, message: 'Invalid email or password' }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('bidStudioUser')
  }

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
    }),
    [user]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === null) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}