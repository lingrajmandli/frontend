"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, User, Phone, MapPin, Mail, Edit2, Save, CheckCircle2 } from "lucide-react"
import { isAuthenticated } from "@/lib/auth"

export default function ProfilePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [profile, setProfile] = useState({
    fullName: "John Doe",
    phone: "+91 9876543210",
    place: "Bangalore, Karnataka",
    email: "john.doe@example.com",
  })

  const [documentsUploaded] = useState({
    aadhaar: true,
    pan: true,
    ration: false,
    passport: true,
  })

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

  // Show loading while checking authentication
  if (isLoading || !isAuthenticated()) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  const handleSave = () => {
    setIsEditing(false)
    // Handle save logic here
  }

  const uploadedCount = Object.values(documentsUploaded).filter(Boolean).length

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.png')" }}>
      {/* Header */}
      <header className="backdrop-blur-md bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              href="/home"
              className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="hidden sm:inline">Back to Home</span>
            </Link>
            <h1 className="ml-auto text-lg sm:text-xl font-semibold text-slate-900">My Profile</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Card */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-6 sm:p-8 animate-in fade-in zoom-in duration-500 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-indigo-100 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 sm:h-10 sm:w-10 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">{profile.fullName}</h2>
                <p className="text-sm text-slate-600">Member since 2024</p>
              </div>
            </div>
            {!isEditing ? (
              <Button
                onClick={() => setIsEditing(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
                size="sm"
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Edit
              </Button>
            ) : (
              <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700 text-white" size="sm">
                <Save className="h-4 w-4 mr-2" />
                Save
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                <User className="h-4 w-4" />
                Full Name
              </label>
              {isEditing ? (
                <Input
                  value={profile.fullName}
                  onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                  className="bg-white/50 border-slate-200"
                />
              ) : (
                <p className="text-base text-slate-900 pl-6">{profile.fullName}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Phone Number
              </label>
              {isEditing ? (
                <Input
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  className="bg-white/50 border-slate-200"
                />
              ) : (
                <p className="text-base text-slate-900 pl-6">{profile.phone}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Place
              </label>
              {isEditing ? (
                <Input
                  value={profile.place}
                  onChange={(e) => setProfile({ ...profile, place: e.target.value })}
                  className="bg-white/50 border-slate-200"
                />
              ) : (
                <p className="text-base text-slate-900 pl-6">{profile.place}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700 mb-1 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Email Address
              </label>
              {isEditing ? (
                <Input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  className="bg-white/50 border-slate-200"
                />
              ) : (
                <p className="text-base text-slate-900 pl-6">{profile.email}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Documents Status Card */}
        <Card className="backdrop-blur-md bg-white/70 border-slate-200 p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-4">Documents Status</h3>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-600">Upload Progress</span>
              <span className="text-sm font-medium text-slate-900">{uploadedCount}/4 Documents</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${(uploadedCount / 4) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-slate-200">
              <span className="text-sm font-medium text-slate-700">Aadhaar Card</span>
              {documentsUploaded.aadhaar ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <span className="text-xs text-slate-500">Not uploaded</span>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-slate-200">
              <span className="text-sm font-medium text-slate-700">PAN Card</span>
              {documentsUploaded.pan ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <span className="text-xs text-slate-500">Not uploaded</span>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-slate-200">
              <span className="text-sm font-medium text-slate-700">Ration Card</span>
              {documentsUploaded.ration ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <span className="text-xs text-slate-500">Not uploaded</span>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-white/50 rounded-lg border border-slate-200">
              <span className="text-sm font-medium text-slate-700">Passport Size Photo</span>
              {documentsUploaded.passport ? (
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              ) : (
                <span className="text-xs text-slate-500">Not uploaded</span>
              )}
            </div>
          </div>

          <Link href="/upload">
            <Button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white">Manage Documents</Button>
          </Link>
        </Card>
      </main>
    </div>
  )
}
