"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Settings, LogOut, Menu, X, Upload, FileText, CreditCard, Heart, Zap, Train } from "lucide-react"
import { isAuthenticated, clearUser } from "@/lib/auth"

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is authenticated
    const checkAuth = () => {
      if (!isAuthenticated()) {
        router.push("/login")
      } else {
        setIsLoading(false)
      }
    }
    checkAuth()
  }, [router])

  const handleLogout = () => {
    clearUser()
    router.push("/login")
  }

  // Show loading or nothing while checking authentication
  if (isLoading || !isAuthenticated()) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.png')" }}>
      {/* Header */}
      <header className="backdrop-blur-md bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold text-sm">A</span>
              </div>
              <h1 className="text-lg sm:text-xl font-semibold text-slate-900">Grama One</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/home"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                Profile
              </Link>
              <Link href="#" className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                Settings
              </Link>
              <Button variant="ghost" size="sm" className="text-slate-600 hover:text-slate-900" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <nav className="md:hidden py-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
              <Link
                href="/home"
                className="block px-3 py-2 text-sm font-medium text-indigo-600 rounded-lg bg-indigo-50"
              >
                Dashboard
              </Link>
              <Link
                href="/profile"
                className="block px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg"
              >
                Profile
              </Link>
              <Link
                href="#"
                className="block px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg"
              >
                Settings
              </Link>
              <button
                className="w-full text-left px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg flex items-center"
                onClick={handleLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </button>
            </nav>
          )}
        </div>
      </header>
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 text-balance">
            Grama One: Your Village, Your Service, One Stop.
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-slate-700 mb-3 max-w-4xl mx-auto text-balance">
            Bringing 800+ Government and Banking services directly to your doorstep.
          </p>
          <p className="text-sm sm:text-base text-slate-600 max-w-3xl mx-auto text-balance">
            No more long travels, no more middlemen—just fast, transparent, and reliable online applications.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* Document Upload Section */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-4 sm:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150 mb-8">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">Upload Your Documents</h3>
          <div className="flex justify-center">
            <Button
              onClick={() => router.push("/upload")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-6 text-base font-medium"
            >
              <Upload className="h-5 w-5 mr-2" />
              Upload Documents
            </Button>
          </div>
        </Card>

        {/* About Grama One */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in duration-500 delay-200 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-4">About Grama One</h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-4">
            Grama One is a flagship initiative by the Government of Karnataka, designed to empower rural citizens by
            providing essential services right in their own neighborhood. At our Grama One shop, we act as a
            single-point assistance center for all your digital needs.
          </p>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
            Whether you need to apply for a Caste or Income Certificate, update your Aadhaar, or access micro-banking
            services, our center is equipped with the latest technology to ensure your applications are processed
            efficiently. Operating from 8:00 AM to 8:00 PM, we make government services accessible at your convenience.
          </p>
        </Card>

        {/* Key Services We Provide */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Key Services We Provide</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Seva Sindhu Services</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Fast application for Income, Caste, Residence, and Birth/Death Certificates.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <User className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Aadhaar Services</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  New enrollment, mobile number updates, and address corrections.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Banking & Finance</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Withdrawals, balance inquiries, and insurance premium payments.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Health & Agriculture</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Ayushman Bharat (Health Cards), PM-Kisan registration, and RTC/Land records.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Utility & Bills</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Easy payment for Electricity (BESCOM/HESCOM), Water, and Telephone bills.
                </p>
              </div>
            </div>

            <div className="flex gap-3 sm:gap-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                  <Train className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Travel & More</h3>
                <p className="text-xs sm:text-sm text-slate-600">KSRTC/Railway ticket bookings and E-stamping.</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Why Visit Our Center */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in duration-500 delay-400 mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6">Why Visit Our Center?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Save Time & Money</h3>
                <p className="text-xs sm:text-sm text-slate-600">No need to travel to Taluk or District offices.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Direct & Transparent</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  We eliminate the need for middlemen, ensuring your fees go exactly where they belong.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">Expert Assistance</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Our trained operators guide you through complex online forms step-by-step.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-1">All-Day Access</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  We are open 7 days a week from 8 AM to 8 PM to fit your schedule.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-4 sm:p-6 animate-in fade-in zoom-in duration-500 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 sm:p-3 bg-indigo-100 rounded-xl">
                <User className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-green-600 bg-green-50 px-2 sm:px-3 py-1 rounded-full">
                +12%
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-1">1,234</h3>
            <p className="text-xs sm:text-sm text-slate-600">Total Users</p>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-4 sm:p-6 lg:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300 mb-8">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4 sm:mb-6">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <Button
              variant="outline"
              className="h-auto py-4 sm:py-6 flex flex-col items-center gap-2 sm:gap-3 bg-white/50 hover:bg-white/80 border-slate-200 hover:border-indigo-300 transition-all"
              onClick={() => router.push("/profile")}
            >
              <User className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">View Profile</span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 sm:py-6 flex flex-col items-center gap-2 sm:gap-3 bg-white/50 hover:bg-white/80 border-slate-200 hover:border-indigo-300 transition-all"
              onClick={() => router.push("/settings")}
            >
              <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600" />
              <span className="text-xs sm:text-sm font-medium text-slate-700">Settings</span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 sm:py-6 flex flex-col items-center gap-2 sm:gap-3 bg-white/50 hover:bg-white/80 border-slate-200 hover:border-indigo-300 transition-all"
              onClick={() => router.push("/documents")}
            >
              <svg
                className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="text-xs sm:text-sm font-medium text-slate-700">Documents</span>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 sm:py-6 flex flex-col items-center gap-2 sm:gap-3 bg-white/50 hover:bg-white/80 border-slate-200 hover:border-indigo-300 transition-all"
              onClick={() => router.push("/messages")}
            >
              <svg
                className="h-6 w-6 sm:h-8 sm:w-8 text-indigo-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span className="text-xs sm:text-sm font-medium text-slate-700">Messages</span>
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
