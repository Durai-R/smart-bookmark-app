# 📌 Smart Bookmark App

A simple real-time bookmark manager built using **Next.js (App Router)**, **Supabase**, and **Tailwind CSS**.

---

## 🚀 Live Demo

🔗 Live URL: https://smart-bookmark-app-ecru-gamma.vercel.app/
📂 GitHub Repo: https://github.com/Durai-R/smart-bookmark-app

---

## 🛠 Tech Stack

- **Frontend:** Next.js (App Router), Tailwind CSS
- **Backend-as-a-Service:** Supabase
- **Authentication:** Google OAuth (Supabase Auth)
- **Database:** PostgreSQL (Supabase)
- **Realtime:** Supabase Realtime
- **Deployment:** Vercel

---

## ✨ Features

- ✅ Google OAuth Login (No email/password)
- ✅ Add bookmark (Title + URL)
- ✅ Delete bookmark
- ✅ Real-time updates across tabs
- ✅ User-specific private bookmarks
- ✅ Row Level Security (RLS) enabled
- ✅ Responsive UI
- ✅ Side-by-side layout (Form + List)

---

## 📂 Project Structure

smart-bookmark-app/
│
├── app/
│ ├── layout.js
│ ├── page.js
│ └── globals.css
│
├── components/
│ ├── AuthButton.js
│ ├── BookmarkForm.js
│ └── BookmarkList.js
│
├── lib/
│ └── supabase.js
│
└── .env

---

## 🗄 Database Design

### Table: `bookmarks`

| Column      | Type |
|-------------|------|
| id          | uuid (Primary Key) |
| user_id     | uuid (Foreign Key → auth.users.id) |
| title       | text |
| url         | text |
| created_at  | timestamp |

---

## 🔐 Row Level Security (RLS)

RLS is enabled to ensure users can only access their own bookmarks.

## ⚡ Real-time Implementation

Used Supabase Realtime with: supabase.channel("realtime-bookmarks") to listen to INSERT, DELETE, and UPDATE events.


# 🧩 Problems Faced & Solutions

## Table Not Found (PGRST205)

Issue:
"Could not find table 'public.bookmarks'"

Solution:
Created the table manually using SQL Editor and ensured it was under the public schema.

## Realtime Not Updating

Issue:
Bookmarks were not updating instantly.

Solution:
Enabled table replication under Database → Replication in Supabase and fixed subscription logic.

## OAuth Redirect Error

Issue:
Google login failed due to redirect URI mismatch.

Solution:
Added Supabase callback URL to Google Cloud OAuth credentials.

## RLS Blocking Inserts

Issue:
Insert failed due to RLS policy.

Solution:
Created proper policies:

auth.uid() = user_id


for SELECT, INSERT, and DELETE.
