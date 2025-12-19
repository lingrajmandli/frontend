export interface User {
  id: string
  phone: string
  password: string
  name: string
  place: string
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null
  
  try {
    const userStr = localStorage.getItem("user")
    if (!userStr) return null
    
    const user = JSON.parse(userStr) as User
    return user
  } catch (error) {
    console.error("Error parsing user from localStorage:", error)
    return null
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null
}

export function clearUser(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
  }
}

