import { User } from './types'

// In production, this should use Netlify Identity
// This is a simplified version for demonstration

export function checkRole(
  user: User | null,
  allowedRoles: User['role'][]
): boolean {
  if (!user) return false
  return allowedRoles.includes(user.role)
}

export function isAdmin(user: User | null): boolean {
  return checkRole(user, ['admin'])
}

export function canEdit(user: User | null): boolean {
  return checkRole(user, ['admin', 'editor'])
}

export function canDraft(user: User | null): boolean {
  return checkRole(user, ['admin', 'editor', 'analyst'])
}

export function canPublish(user: User | null): boolean {
  return checkRole(user, ['admin'])
}

// Mock authentication - replace with Netlify Identity
export function getCurrentUser(): User | null {
  // This should be replaced with actual Netlify Identity integration
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem('user')
    if (userStr) {
      return JSON.parse(userStr) as User
    }
  }
  return null
}

export function authenticateUser(
  email: string,
  password: string
): User | null {
  // Mock authentication - replace with Netlify Identity
  // For demo purposes only
  if (password === 'admin') {
    const user: User = {
      id: '1',
      email,
      role: 'admin',
      name: 'Admin User',
    }
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(user))
    }
    return user
  }
  return null
}

export function logoutUser(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user')
  }
}
