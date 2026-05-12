// Auth utility functions

export const setAuthTokens = (token, user) => {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}

export const getAuthToken = () => {
  return localStorage.getItem('token')
}

export const getAuthUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

export const clearAuthTokens = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export const isAuthenticated = () => {
  return !!getAuthToken()
}
