const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

export interface RegisterRequest {
  phone: string
  password: string
  name: string
  place: string
}

export interface RegisterResponse {
  message: string
  userId: {
    id: string
    phone: string
    password: string
    name: string
    place: string
  }
}

export interface LoginRequest {
  phone: string
  password: string
}

export interface LoginResponse {
  id: string
  phone: string
  password: string
  name: string
  place: string
}

export interface ApiError {
  message: string
  error?: string
}

async function extractErrorMessage(response: Response): Promise<string> {
  const defaultMsg = `HTTP error! status: ${response.status}`
  try {
    const text = await response.text()
    if (!text) return defaultMsg

    // Try to parse JSON error body
    try {
      const parsed = JSON.parse(text)
      return parsed?.message || parsed?.error || text || defaultMsg
    } catch {
      // Not JSON, return raw text
      return text
    }
  } catch {
    return defaultMsg
  }
}

export async function registerUser(data: RegisterRequest): Promise<RegisterResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/user/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorData: ApiError = await response.json().catch(() => ({
        message: `HTTP error! status: ${response.status}`,
      }))
      throw new Error(errorData.message || errorData.error || "Registration failed")
    }

    const result: RegisterResponse = await response.json()
    return result
  } catch (error) {
    // Handle network errors (CORS, backend not running, etc.)
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error(
        "Failed to fetch. Please check:\n1. Is the backend server running on http://localhost:8080?\n2. Is CORS configured correctly in your Spring Boot backend?"
      )
    }
    
    // Handle other fetch errors
    if (error instanceof TypeError) {
      throw new Error(`Network error: ${error.message}. Please check if the backend server is running.`)
    }
    
    // Re-throw Error instances as-is
    if (error instanceof Error) {
      throw error
    }
    
    // Fallback for unknown errors
    throw new Error("Network error. Please check if the backend server is running.")
  }
}

export async function loginUser(data: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const msg = await extractErrorMessage(response)
      const errorMessage = msg || `Login failed (status: ${response.status})`
      const err = new Error(errorMessage)
      // attach status for callers who want to inspect it
      ;(err as any).status = response.status
      throw err
    }

    const result: LoginResponse = await response.json()
    return result
  } catch (error) {
    // Handle network errors (CORS, backend not running, etc.)
    if (error instanceof TypeError && error.message === "Failed to fetch") {
      throw new Error(
        "Failed to fetch. Please check:\n1. Is the backend server running on http://localhost:8080?\n2. Is CORS configured correctly in your Spring Boot backend?"
      )
    }
    
    // Handle other fetch errors
    if (error instanceof TypeError) {
      throw new Error(`Network error: ${error.message}. Please check if the backend server is running.`)
    }
    
    // Re-throw Error instances as-is
    if (error instanceof Error) {
      throw error
    }
    
    // Fallback for unknown errors
    throw new Error("Network error. Please check if the backend server is running.")
  }
}

