# Inkwell - Modern Blog Platform

A beautiful, fully responsive blog web application built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Authentication**: Login & Signup with modern UI and client-side validation
- **Landing Page**: High-impact hero section with animations and CTAs
- **Blog Feed**: Browse articles with search and category filters
- **Blog Detail**: Read full articles with like, bookmark, and share functionality
- **Write Page**: Create articles with live preview and draft saving
- **User Profile**: View your articles, stats, and liked posts
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Framer Motion powered micro-interactions

## Pages

1. **Landing Page** (`/`) - Marketing page with hero, features, and CTA sections
2. **Login** (`/login`) - User authentication with floating labels
3. **Signup** (`/signup`) - User registration with password strength indicator
4. **Home/Feed** (`/home`) - Blog feed with search and category filters
5. **Blog Detail** (`/blog/[id]`) - Full article view with engagement options
6. **Write** (`/write`) - Article creation with preview mode
7. **Profile** (`/profile`) - User profile with articles and stats

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Getting Started

1. Install dependencies (already done):
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Demo Usage

- Use any email and password (min 6 characters) to login/signup
- All data is stored in localStorage (demo mode)
- Click "Explore Blogs" or navigate to `/home` to see the blog feed
- Click on any article to view the full post
- Use the "Write" button to create new articles

## Project Structure

```
inkwell-blog/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Landing page
│   ├── layout.tsx         # Root layout with AuthProvider
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── home/              # Blog feed page
│   ├── blog/[id]/         # Blog detail page
│   ├── write/             # Write/create blog page
│   └── profile/           # User profile page
├── components/            # Reusable components
│   ├── ui/               # UI components (Button, Input)
│   ├── layout/           # Layout components (Navbar)
│   └── blog/             # Blog components (BlogCard)
├── contexts/             # React contexts (AuthContext)
├── data/                 # Mock data
├── lib/                  # Utilities
└── types/                # TypeScript types
```

## Design Features

- **Glassmorphism**: Frosted glass effects with backdrop blur
- **Gradient Accents**: Purple, blue, and pink gradient combinations
- **Smooth Transitions**: Framer Motion animations throughout
- **Floating Labels**: Modern input fields with animated labels
- **Micro-interactions**: Hover effects, scale animations, and transitions
- **Dark Theme**: Beautiful dark color scheme with proper contrast

## Building for Production

```bash
npm run build
npm start
```

## Created By

Built for a judged event - showcasing modern web development practices, clean code, and beautiful UI/UX design.

---

**Note**: This is a demo application using mock data and localStorage for persistence. For production use, integrate with a real backend API and database.
