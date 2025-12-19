"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { registerUser } from "@/lib/api"

export function RegisterForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordError, setPasswordError] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    place: "",
  })

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPasswordError("")
    setError("")

    // Validation
    if (password !== confirmPassword) {
      setPasswordError("Passwords do not match")
      return
    }

    if (!formData.name || !formData.phone || !formData.place || !password) {
      setError("Please fill in all fields")
      return
    }

    setIsLoading(true)

    try {
      const response = await registerUser({
        phone: formData.phone,
        password: password,
        name: formData.name,
        place: formData.place,
      })

      // Store user data in localStorage
      if (typeof window !== "undefined") {
        localStorage.setItem("user", JSON.stringify(response.userId))
      }

      // Show success message
      alert(`Registration successful! Welcome ${response.userId.name}`)

      // Redirect to home page
      router.push("/home")
    } catch (err) {
      console.error("Registration error:", err)
      const errorMessage = err instanceof Error ? err.message : "Registration failed. Please try again."
      setError(errorMessage)
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    if (id === "fullName") {
      setFormData({ ...formData, name: value })
    } else if (id === "phone") {
      setFormData({ ...formData, phone: value })
    } else if (id === "place") {
      setFormData({ ...formData, place: value })
    }
  }

  return (
    <Card className="w-full max-w-sm mx-auto rounded-2xl bg-white/70 backdrop-blur-md border border-slate-200 shadow-lg animate-in zoom-in-95 duration-300 delay-150">
      <CardHeader className="space-y-1 px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4">
        <CardTitle className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          Create an account
        </CardTitle>
        <CardDescription className="text-xs sm:text-sm md:text-base text-muted-foreground">
          Enter your information to get started
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
        <form onSubmit={onSubmit} className="space-y-2.5 sm:space-y-3.5">
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="fullName" className="text-xs sm:text-sm font-medium text-foreground">
              Full Name
            </Label>
            <Input
              id="fullName"
              placeholder="Your Name"
              type="text"
              autoCapitalize="words"
              autoComplete="name"
              autoCorrect="off"
              disabled={isLoading}
              required
              value={formData.name}
              onChange={handleInputChange}
              className="h-9 sm:h-10 text-sm rounded-lg border-border bg-background text-foreground"
            />
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="phone" className="text-xs sm:text-sm font-medium text-foreground">
              Phone Number
            </Label>
            <Input
              id="phone"
              placeholder="+91 9999999999"
              type="tel"
              autoComplete="tel"
              disabled={isLoading}
              required
              value={formData.phone}
              onChange={handleInputChange}
              className="h-9 sm:h-10 text-sm rounded-lg border-border bg-background text-foreground"
            />
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="place" className="text-xs sm:text-sm font-medium text-foreground">
              Place
            </Label>
            <Input
              id="place"
              placeholder="village Name"
              type="text"
              autoCapitalize="words"
              autoComplete="address-level2"
              disabled={isLoading}
              required
              value={formData.place}
              onChange={handleInputChange}
              className="h-9 sm:h-10 text-sm rounded-lg border-border bg-background text-foreground"
            />
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="password" className="text-xs sm:text-sm font-medium text-foreground">
              Create Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                placeholder="Create a password"
                type={showPassword ? "text" : "password"}
                autoCapitalize="none"
                autoComplete="new-password"
                disabled={isLoading}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-9 sm:h-10 text-sm rounded-lg border-border bg-background text-foreground pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>
            </div>
          </div>
          <div className="space-y-1 sm:space-y-1.5">
            <Label htmlFor="confirmPassword" className="text-xs sm:text-sm font-medium text-foreground">
              Re-enter Password
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                placeholder="Re-enter your password"
                type={showConfirmPassword ? "text" : "password"}
                autoCapitalize="none"
                autoComplete="new-password"
                disabled={isLoading}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-9 sm:h-10 text-sm rounded-lg border-border bg-background text-foreground pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
              </button>
            </div>
            {passwordError && <p className="text-xs sm:text-sm text-red-600">{passwordError}</p>}
          </div>
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-xs sm:text-sm text-red-600 whitespace-pre-line">{error}</p>
            </div>
          )}
          <Button
            type="submit"
            className="w-full h-9 sm:h-10 text-sm sm:text-base bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg font-medium transition-colors"
            disabled={isLoading}
          >
            {isLoading ? "Creating account..." : "Sign up"}
          </Button>
        </form>
        <div className="mt-3 sm:mt-4 text-center text-xs sm:text-sm text-muted-foreground md:hidden">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-primary font-medium hover:text-primary/80 transition-colors hover:underline underline-offset-2"
          >
            Sign in
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
