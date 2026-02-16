"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function BookmarkForm({ user, fetchBookmarks }) {
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title || !url) return

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: user.id,
    })
    fetchBookmarks()

    setTitle("")
    setUrl("")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        placeholder="Bookmark title"
        className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="url"
        placeholder="https://example.com"
        className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-medium transition-all duration-200 active:scale-95 cursor-pointer"
      >
        Add Bookmark
      </button>
    </form>
  )
}
