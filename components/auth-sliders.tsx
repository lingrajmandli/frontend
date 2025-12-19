"use client"

import { useState } from "react"
import { RegisterForm } from "./register-form"
import { LoginForm } from "./login-form"

export function AuthSlider() {
  const [activeForm, setActiveForm] = useState<"signup" | "login">("signup")

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex justify-center mb-8 gap-4">
        <button
          onClick={() => setActiveForm("signup")}
          className={`px-8 py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 transform ${
            activeForm === "signup"
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/50 scale-105 -translate-y-0.5"
              : "bg-white/50 backdrop-blur-sm text-slate-700 hover:bg-white/70 hover:scale-105 hover:-translate-y-0.5"
          }`}
        >
          Sign Up
        </button>
        <button
          onClick={() => setActiveForm("login")}
          className={`px-8 py-3 rounded-lg font-medium text-sm sm:text-base transition-all duration-300 transform ${
            activeForm === "login"
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/50 scale-105 -translate-y-0.5"
              : "bg-white/50 backdrop-blur-sm text-slate-700 hover:bg-white/70 hover:scale-105 hover:-translate-y-0.5"
          }`}
        >
          Login
        </button>
      </div>

      <div className="relative w-full overflow-hidden">
        <div
          className="flex transition-all duration-700 ease-in-out"
          style={{
            transform: activeForm === "signup" ? "translateX(0)" : "translateX(-50%)",
            width: "200%",
          }}
        >
          {/* Sign Up Form */}
          <div
            className={`w-1/2 flex justify-center px-4 transition-all duration-700 ${
              activeForm === "signup" ? "opacity-100 scale-100" : "opacity-50 scale-95"
            }`}
          >
            <RegisterForm />
          </div>

          {/* Login Form */}
          <div
            className={`w-1/2 flex justify-center px-4 transition-all duration-700 ${
              activeForm === "login" ? "opacity-100 scale-100" : "opacity-50 scale-95"
            }`}
          >
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  )
}
