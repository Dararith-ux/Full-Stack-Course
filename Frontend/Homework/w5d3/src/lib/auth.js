const USER_KEY = 'elearning-user'
const TOKEN_KEY = 'elearning-token'
const ENROLLMENTS_KEY = 'elearning-enrollments'

export function getStoredUser() {
  const rawUser = localStorage.getItem(USER_KEY)

  if (!rawUser) {
    return null
  }

  try {
    return JSON.parse(rawUser)
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

export function isAuthenticated() {
  return Boolean(getToken() && getStoredUser())
}

export function loginWithRole({ email, password, role }) {
  const user = {
    id: Date.now(),
    name: email.split('@')[0].replace(/[._-]/g, ' '),
    email,
    role,
    avatar: email.charAt(0).toUpperCase(),
    bio: role === 'student'
      ? 'Focused on completing practical frontend projects.'
      : role === 'instructor'
        ? 'Building and teaching modern web development courses.'
        : 'Managing platform quality, access, and growth.',
    password,
  }

  localStorage.setItem(USER_KEY, JSON.stringify(user))
  localStorage.setItem(TOKEN_KEY, `mock-token-${Date.now()}`)

  return user
}

export function logout() {
  localStorage.removeItem(USER_KEY)
  localStorage.removeItem(TOKEN_KEY)
}

export function updateStoredUser(nextUser) {
  localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
}

export function getEnrollments() {
  const raw = localStorage.getItem(ENROLLMENTS_KEY)

  if (!raw) {
    return []
  }

  try {
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem(ENROLLMENTS_KEY)
    return []
  }
}

export function saveEnrollments(courseIds) {
  localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(courseIds))
}
