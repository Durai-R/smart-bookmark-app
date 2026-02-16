"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"
import AuthButton from "@/components/AuthButton"
import BookmarkForm from "@/components/BookmarkForm"
import BookmarkList from "@/components/BookmarkList"

export default function Home() {
  const [user, setUser] = useState(null)
  const [bookmarks, setBookmarks] = useState([])

  useEffect(() => {
    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (user) {
      fetchBookmarks()
      subscribeRealtime()
    }
  }, [user])

  async function getUser() {
    const { data } = await supabase.auth.getUser()
    setUser(data.user)
  }

  async function fetchBookmarks() {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false })

    setBookmarks(data || [])
  }

  function subscribeRealtime() {
    supabase
      .channel("bookmarks-channel")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookmarks" },
        () => {
          fetchBookmarks()
        }
      )
      .subscribe()
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="bg-white shadow-md rounded-xl p-10 w-full max-w-md text-center">
          <h1 className="text-4xl font-semibold mb-3 text-gray-900">
            Smart Bookmark
          </h1>
          <p className="text-gray-600 mb-8">
            Save and manage your favorite links.
          </p>
          <AuthButton user={user} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="w-full">
        <div className="bg-white shadow-md rounded-xl p-8 mb-8">
          <div className="flex items-center justify-between pb-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              {(user?.user_metadata?.avatar_url ||  user.user_metadata?.picture)? (
                <img
                  src={user.user_metadata.avatar_url || user.user_metadata?.picture}
                  alt="Avatar"
                  className="w-12 h-12 rounded-full"
                />
              ) : (
                <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-lg">
                  {user?.email?.[0]?.toUpperCase()}
                </div>
              )}
              <div className="text-left">
                <p className="font-semibold text-gray-900">
                  {user?.user_metadata?.full_name || user?.email}
                </p>
                <p className="text-sm text-gray-500">
                  {user?.email}
                </p>
              </div>
            </div>
            <AuthButton user={user} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white shadow-md rounded-xl p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Add Bookmark
            </h2>
            <BookmarkForm user={user} fetchBookmarks={fetchBookmarks} />
          </div>

          <div className="bg-white shadow-md rounded-xl p-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Your Bookmarks
            </h2>
            <div className="max-h-96 overflow-y-auto">
              <BookmarkList bookmarks={bookmarks} fetchBookmarks={fetchBookmarks} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
