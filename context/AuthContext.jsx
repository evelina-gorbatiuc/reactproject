import { createContext, useContext } from 'react'
import { useUserStore } from '../store/useUserStore'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const { user, isAuth, login, logout } = useUserStore()

  return (
    <AuthContext.Provider value={{ user, isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}