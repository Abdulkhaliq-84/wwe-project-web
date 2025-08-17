// API Configuration
export const API_BASE_URL = 'http://localhost:5047'
export const API_ENDPOINTS = {
  wrestlers: '/api/wrestlers',
  users: '/api/users',
  events: '/api/events',
} as const

// API Helper Functions
export const apiUrl = (endpoint: string) => `${API_BASE_URL}${endpoint}`

export const getImageUrl = (imagePath: string | null | undefined): string | null => {
  if (!imagePath) return null
  // Ensure imagePath starts with / for proper URL construction
  const path = imagePath.startsWith('/') ? imagePath : `/${imagePath}`
  return `${API_BASE_URL}${path}`
}

// Authentication helpers
export const getAuthToken = (): string | null => {
  const user = localStorage.getItem('user')
  if (user) {
    try {
      const userData = JSON.parse(user)
      return userData.token || null
    } catch {
      return null
    }
  }
  return null
}

export const getAuthHeaders = (): Record<string, string> => {
  const token = getAuthToken()
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

export const isAuthenticated = (): boolean => {
  return getAuthToken() !== null
}

export const clearAuthData = (): void => {
  localStorage.removeItem('user')
}

export const redirectToSignIn = (): void => {
  clearAuthData()
  window.location.href = '/signin'
}

// API Health Check
export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/wrestlers`, {
      method: 'HEAD',
      headers: { 'Accept': 'application/json' }
    })
    return response.ok
  } catch {
    return false
  }
}

// Fetch wrapper with error handling and authentication
export const apiRequest = async (url: string, options?: RequestInit) => {
  try {
    const authHeaders = getAuthHeaders()
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...authHeaders,
    }
    
    // Add any additional headers from options
    if (options?.headers) {
      if (options.headers instanceof Headers) {
        options.headers.forEach((value, key) => {
          headers[key] = value
        })
      } else if (Array.isArray(options.headers)) {
        options.headers.forEach(([key, value]) => {
          headers[key] = value
        })
      } else {
        Object.assign(headers, options.headers)
      }
    }
    
    const response = await fetch(url, {
      ...options,
      headers,
    })

    if (!response.ok) {
      if (response.status === 401) {
        // Token expired or invalid, redirect to sign in
        redirectToSignIn()
        throw new Error('Authentication required. Please sign in.')
      }
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    return response
  } catch (error) {
    console.error('API request error:', error)
    throw error
  }
}

// Authenticated fetch for form data (file uploads)
export const apiRequestFormData = async (url: string, formData: FormData) => {
  try {
    const token = getAuthToken()
    const headers: Record<string, string> = {}
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: formData,
    })

    if (!response.ok) {
      if (response.status === 401) {
        redirectToSignIn()
        throw new Error('Authentication required. Please sign in.')
      }
      throw new Error(`API request failed: ${response.status} ${response.statusText}`)
    }

    return response
  } catch (error) {
    console.error('API request error:', error)
    throw error
  }
}
