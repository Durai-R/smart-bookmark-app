"use client"

import { supabase } from "@/lib/supabase"

export default function BookmarkList({ bookmarks, fetchBookmarks }) {
  async function deleteBookmark(id) {
    await supabase.from("bookmarks").delete().eq("id", id)
    fetchBookmarks()
  }

  if (bookmarks.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-gray-500">No bookmarks yet.</p>
        <p className="text-sm text-gray-400 mt-1">Start by adding your first link above.</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {bookmarks.map((bookmark) => (
        <div
          key={bookmark.id}
          className="flex justify-between items-start bg-white border border-gray-200 p-4 rounded-lg hover:shadow-md transition-all duration-200"
        >
          <div className="flex-1">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline cursor-pointer text-base"
            >
              {bookmark.title}
            </a>
            <p className="text-sm text-gray-500 break-all mt-1">
              {bookmark.url}
            </p>
          </div>

          <button
            onClick={() => deleteBookmark(bookmark.id)}
            className="ml-4 text-red-500 hover:text-red-700 transition-colors duration-200 cursor-pointer font-medium text-sm hover:underline"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}
