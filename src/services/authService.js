import api from './api'

const TOKEN_KEY = 'token'
const USER_KEY = 'user'

function saveAuth(responseData) {
  if (!responseData?.accessToken) {
    throw new Error('No se recibio accessToken del backend.')
  }

  localStorage.setItem(TOKEN_KEY, responseData.accessToken)

  const userData = responseData.user || {
    email: responseData.email
  }
  localStorage.setItem(USER_KEY, JSON.stringify(userData))
}

export default {
  async register(payload) {
    const { data } = await api.post('/register', payload)
    saveAuth(data)
    return data
  },

  async login(payload) {
    const { data } = await api.post('/login', payload)
    saveAuth(data)
    return data
  },

  logout() {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  },

  isAuthenticated() {
    return Boolean(localStorage.getItem(TOKEN_KEY))
  },

  getUser() {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? JSON.parse(raw) : null
  }
}
