import RegisterForm  from "@/components/register-form"
import { AuthSlider } from "@/components/auth-sliders"

// export default function RegisterPage() {
//   return (
//     <div
//       className="min-h-screen flex items-center justify-center px-3 sm:px-6 md:px-8 lg:px-12 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-cover bg-center bg-no-repeat"
//       style={{ backgroundImage: "url('/background.png')" }}
//     >
//       <div className="hidden md:block w-full">
//         <AuthSlider />
//       </div>
//       <div className="block md:hidden">
//         <RegisterForm />
//       </div>
//     </div>
//   )
export default function RegisterPage() {
  return (
    <div className="...">
      {/* ON DESKTOP: Shows the Slider */}
      <div className="hidden md:block w-full">
        <AuthSlider /> 
      </div>
      
      {/* ON MOBILE: Shows ONLY the Register Form */}
      <div className="block md:hidden">
        <RegisterForm />
      </div>
    </div>
  )
}
