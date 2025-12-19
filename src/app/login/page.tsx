import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-3 sm:px-6 md:px-8 lg:px-12 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <LoginForm />
    </div>
  )
}
