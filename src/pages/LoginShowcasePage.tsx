import { LoginForm05 } from "@/components/login-form-05"
import loginBack1 from "@/assets/loginBack1.png"

export function LoginShowcasePage() {
  return (
    <div className="relative min-h-svh w-full bg-neutral-950 text-white selection:bg-indigo-500/30">
      {/* Premium Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-500/20 blur-[120px] rounded-full opacity-50" />
         <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-purple-500/10 blur-[100px] rounded-full opacity-30" />
      </div>

      {/* Login 05 Layout */}
      <div className="relative flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
        <img
          src={loginBack1}
          alt="Background"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative w-full max-w-sm z-10">
          <LoginForm05 />
        </div>
      </div>
    </div>
  )
}

export default LoginShowcasePage
