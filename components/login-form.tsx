"use client"

import type React from "react"

import Cookies from "js-cookie"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"
import { useRouter } from "next/navigation"
import { loginUser } from "@/lib/api"

export default function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [formData, setFormData] = useState({
    phoneNumber: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)
    setErrorMessage("")

    try {
      const response = await fetch("http://localhost:8080/user/login", {
        method: "POST",
        headers: {  
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone : formData.phoneNumber,
          password : formData.password
        }),
      })
      if (response.ok) {
        const data = await response.json()
        console.log("Full Backend Response:", data)
        Cookies.set("token", data.profileId.id, { expires: 7 })
        localStorage.setItem("userName", data.name || "User");
        setTimeout(() => {
          router.refresh()
          router.push("/home")
        }, 500)
      } else {
        const errorText = await response.text();
        if (response.status === 404) {
          setErrorMessage("This phone number is not registered.");
        } else if (response.status === 401) {
          setErrorMessage("Incorrect password. Please try again.");
        } else {
          setErrorMessage(errorText || "Login failed. Please try again.");
        }
      }
    } catch (error) {
      setErrorMessage("An error occurred. Please try again.")
    } finally { 
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(errorMessage) setErrorMessage("")
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <Card className="w-full max-w-sm backdrop-blur-md bg-white/70 border border-slate-200 shadow-xl animate-in zoom-in-95 duration-300 delay-150">
      <CardHeader className="space-y-1 px-4 sm:px-6 pt-5 sm:pt-6 pb-4 sm:pb-5">
        <CardTitle className="text-xl sm:text-2xl md:text-3xl font-semibold text-center text-slate-900">
          Welcome Back
        </CardTitle>
        <CardDescription className="text-center text-slate-600 text-xs sm:text-sm">
          Enter your credentials to access your account
        </CardDescription>
      </CardHeader>
      <CardContent className="px-4 sm:px-6 pb-5 sm:pb-6">
        <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="phoneNumber" className="text-xs sm:text-sm font-medium text-slate-700">
              Phone Number
            </Label>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              type="tel"
              placeholder="Enter your phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              className="h-9 sm:h-10 text-sm sm:text-base bg-white/80 border-slate-300 focus:border-indigo-600 focus:ring-indigo-600"
            />
          </div>

          <div className="space-y-1.5 sm:space-y-2">
            <Label htmlFor="password" className="text-xs sm:text-sm font-medium text-slate-700">
              Password
            </Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="h-9 sm:h-10 text-sm sm:text-base bg-white/80 border-slate-300 focus:border-indigo-600 focus:ring-indigo-600 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 transition-colors"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 sm:h-5 sm:w-5" />
                ) : (
                  <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                )}
          </button>
          </div>
          {errorMessage && (
            <div className="p-3 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg animate-in fade-in zoom-in duration-200">
              {errorMessage}
            </div>)}
          </div>
          <Button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-9 sm:h-10 text-sm sm:text-base font-medium mt-4 sm:mt-6"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Log In"}
          </Button>

          <p className="text-center text-xs sm:text-sm text-slate-600 mt-3 sm:mt-4 md:hidden">
            Don&apos;t have an account?{" "}
            <Link
              href="/"
              className="text-indigo-600 hover:text-indigo-700 font-medium hover:underline underline-offset-2"
            >
              Sign up
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
