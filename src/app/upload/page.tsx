"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Upload, Check, X } from "lucide-react"
import { isAuthenticated } from "@/lib/auth"

type DocumentType = "aadhaar" | "pan" | "ration" | "passport"

export default function UploadPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [uploadedDocuments, setUploadedDocuments] = useState<Record<DocumentType, string | null>>({
    aadhaar: null,
    pan: null,
    ration: null,
    passport: null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleFileUpload = (docType: DocumentType, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadedDocuments((prev) => ({
        ...prev,
        [docType]: file.name,
      }))
    }
  }

  const handleRemoveDocument = (docType: DocumentType) => {
    setUploadedDocuments((prev) => ({
      ...prev,
      [docType]: null,
    }))
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate upload process
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Show success message
    alert("Documents submitted successfully!")

    setIsSubmitted(true)

    setIsSubmitting(false)
  }

  const documents = [
    { id: "aadhaar" as DocumentType, label: "Aadhaar Card", icon: "🪪" },
    { id: "pan" as DocumentType, label: "PAN Card", icon: "💳" },
    { id: "ration" as DocumentType, label: "Ration Card", icon: "📋" },
    { id: "passport" as DocumentType, label: "Passport Size Photo", icon: "📷" },
  ]

  const anyUploaded = Object.values(uploadedDocuments).some((doc) => doc !== null)

  return (
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/background.png')" }}>
      {/* Header */}
      <header className="backdrop-blur-md bg-white/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link
              href="/home"
              className="flex items-center gap-2 text-slate-900 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm font-medium hidden sm:inline">Back to Home</span>
            </Link>
            <h1 className="text-lg sm:text-xl font-semibold text-slate-900">Upload Documents</h1>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-1 text-center">Upload Your Documents</h2>
          <p className="text-xs sm:text-sm text-white/90 text-center">Please upload the following documents</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
          {documents.map((doc) => (
            <Card
              key={doc.id}
              className="backdrop-blur-md bg-white/70 border-slate-200 p-4 hover:shadow-lg transition-all duration-300 animate-in fade-in zoom-in"
            >
              <div className="flex flex-col items-center text-center gap-2">
                <div className="text-2xl">{doc.icon}</div>
                <h3 className="text-sm font-semibold text-slate-900">{doc.label}</h3>

                {uploadedDocuments[doc.id] ? (
                  <div className="w-full space-y-2">
                    {isSubmitted && (
                      <div className="p-2 bg-green-50 rounded-lg border border-green-200">
                        <div className="flex items-center gap-2 mb-1">
                          <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                          <span className="text-xs text-green-700 font-medium">Uploaded</span>
                        </div>
                        <p
                          className="text-xs text-slate-700 font-medium truncate px-1"
                          title={uploadedDocuments[doc.id]!}
                        >
                          {uploadedDocuments[doc.id]}
                        </p>
                      </div>
                    )}
                    {!isSubmitted && (
                      <p className="text-xs text-slate-700 font-medium truncate px-2 py-1 bg-slate-100 rounded">
                        {uploadedDocuments[doc.id]}
                      </p>
                    )}
                    <div className="flex gap-2">
                      <label htmlFor={`${doc.id}-upload`} className="flex-1">
                        <input
                          type="file"
                          id={`${doc.id}-upload`}
                          className="hidden"
                          onChange={(e) => handleFileUpload(doc.id, e)}
                          accept=".pdf,.jpg,.jpeg,.png"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="w-full border-indigo-300 hover:bg-indigo-50 bg-transparent text-indigo-600 text-xs font-medium"
                          onClick={() => document.getElementById(`${doc.id}-upload`)?.click()}
                        >
                          <Upload className="h-3 w-3 mr-1" />
                          {isSubmitted ? "Update" : "Replace"}
                        </Button>
                      </label>
                      <Button
                        onClick={() => handleRemoveDocument(doc.id)}
                        variant="outline"
                        size="sm"
                        className="border-red-300 hover:bg-red-50 bg-transparent text-red-600 text-xs"
                        title="Remove document"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <label htmlFor={`${doc.id}-upload`} className="w-full">
                    <input
                      type="file"
                      id={`${doc.id}-upload`}
                      className="hidden"
                      onChange={(e) => handleFileUpload(doc.id, e)}
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <Button
                      type="button"
                      size="sm"
                      className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs"
                      onClick={() => document.getElementById(`${doc.id}-upload`)?.click()}
                    >
                      <Upload className="h-3 w-3 mr-1" />
                      Upload
                    </Button>
                  </label>
                )}
              </div>
            </Card>
          ))}
        </div>

        {anyUploaded && (
          <div className="flex justify-center animate-in fade-in zoom-in">
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : isSubmitted ? (
                "Update All Documents"
              ) : (
                "Submit All Documents"
              )}
            </Button>
          </div>
        )}
      </main>
    </div>
  )
}
