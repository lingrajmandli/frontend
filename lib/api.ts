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
      const errorData: ApiError = await response.json().catch(() => ({
        message: `HTTP error! status: ${response.status}`,
      }))
      throw new Error(errorData.message || errorData.error || "Login failed")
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

