"use client"

import { supabase } from "@/lib/supabase"

export default function AuthButton({ user }) {
  async function login() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    })
  }

  async function logout() {
    await supabase.auth.signOut()
    window.location.reload()
  }

  if (!user) {
    return (
      <button
        onClick={login}
        className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 hover:bg-gray-50 active:scale-95 transition-all duration-200 px-6 py-3 rounded-lg cursor-pointer"
      >
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google"
          className="w-5 h-5"
        />
        <span className="text-gray-700 font-medium">
          Sign in with Google
        </span>
      </button>
    )
  }

  return (
    <button
      onClick={logout}
      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-all duration-200 active:scale-95 cursor-pointer text-sm font-medium"
    >
      Logout
    </button>
  )
}
