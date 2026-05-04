import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export const useUserStore = create(devtools(persist((set) => ({
  user: null,
  isAuth: false,

  login: (username, password) => {
    if (username && password) {
      const userData = { username, name: username, email: `${username}@store.com` }
      set({ user: userData, isAuth: true })
      return true
    }
    return false
  },

  logout: () => set({ user: null, isAuth: false }),

}), { name: 'user-storage' }), { name: 'UserStore' }))