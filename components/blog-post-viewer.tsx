"use client"

import { useEffect, useState } from "react"

interface BlogPost {
  id: number
  title: string
  category: string
  date: string
  readTime: string
  excerpt: string
  content: string
  tags: string[]
  status: "published" | "classified" | "draft"
  priority: "high" | "medium" | "low"
  author: string
}

interface BlogPostViewerProps {
  post: BlogPost
  onClose: () => void
}

export default function BlogPostViewer({ post, onClose }: BlogPostViewerProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  // Device detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // Loading animation
  useEffect(() => {
    const timer = setInterval(
      () => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            setIsLoading(false)
            clearInterval(timer)
            return 100
          }
          return prev + (isMobile ? 5 : 4)
        })
      },
      isMobile ? 25 : 30,
    )

    return () => clearInterval(timer)
  }, [isMobile])

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setScrollProgress(Math.min(scrollPercent, 100))
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [])

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }

    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "text-green-400 bg-green-400"
      case "classified":
        return "text-red-400 bg-red-400"
      case "draft":
        return "text-yellow-400 bg-yellow-400"
      default:
        return "text-gray-400 bg-gray-400"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-400 bg-red-400"
      case "medium":
        return "text-yellow-400 bg-yellow-400"
      case "low":
        return "text-blue-400 bg-blue-400"
      default:
        return "text-gray-400 bg-gray-400"
    }
  }

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-6">
          <div className="text-amber-secondary text-sm text-center leading-relaxed">
            {"[ESTABLISHING SECURE CONNECTION...]"}
            <br />
            {"[AUTHENTICATING USER ACCESS...]"}
            <br />
            {"[DOWNLOADING RESEARCH DATA...]"}
            <br />
            {"[PROGRESS: " + loadingProgress + "%]"}
          </div>

          <div className="w-full bg-terminal-dark rounded-full h-4 border border-amber-secondary overflow-hidden">
            <div
              className="bg-gradient-to-r from-green-600 to-green-400 h-full rounded-full transition-all duration-100 flex items-center justify-center relative"
              style={{ width: `${loadingProgress}%` }}
            >
              {loadingProgress > 15 && (
                <span className="text-black text-xs font-bold absolute inset-0 flex items-center justify-center">
                  {loadingProgress}%
                </span>
              )}
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-green-300 opacity-75 animate-pulse"></div>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-amber-secondary border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-amber-secondary border-opacity-30 rounded-full"></div>
              <div className="absolute inset-2 w-12 h-12 border-2 border-green-300 border-b-transparent rounded-full animate-spin animate-reverse"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (

    <div className="fixed inset-0 z-50 bg-black text-amber-primary font-mono overflow-y-auto">
      {/* Enhanced Header Bar - Mobile Optimized */}
      <div className="sticky top-0 z-10 bg-terminal-bg bg-opacity-95 backdrop-blur-sm border-b border-amber-secondary">
        <div className="px-3 sm:px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            {/* Left Section - Mobile Optimized */}
            <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
              <button
                onClick={onClose}
                className="text-amber-primary hover:text-green-300 transition-colors flex items-center gap-1 sm:gap-2 flex-shrink-0"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="sm:w-4 sm:h-4">
                  <path d="M19 7l-.867.5L12 11.5 5.867 7.5 5 7l7-4 7 4zM5 10l7 4 7-4v6l-7 4-7-4v-6z" />
                </svg>
                <span className="text-xs sm:text-sm">{isMobile ? "[BACK]" : "[RETURN_TO_DATABASE]"}</span>
              </button>
              <div className="text-amber-secondary text-xs sm:text-sm truncate">
                {"DOC_ID: " + post.id.toString().padStart(4, "0")}
              </div>
            </div>

            {/* Right Section - Mobile Optimized */}
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              <div className="text-amber-secondary text-xs hidden sm:block">
                {"SCROLL: " + Math.round(scrollProgress) + "%"}
              </div>
              <div className="flex gap-1 sm:gap-2">
                <span
                  className={`text-xs px-1.5 sm:px-2 py-1 rounded text-black ${getStatusColor(post.status).split(" ")[1]}`}
                >
                  {isMobile ? post.status.charAt(0).toUpperCase() : post.status.toUpperCase()}
                </span>
                <span
                  className={`text-xs px-1.5 sm:px-2 py-1 rounded text-black ${getPriorityColor(post.priority).split(" ")[1]}`}
                >
                  {isMobile ? post.priority.charAt(0).toUpperCase() : post.priority.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-2 w-full bg-terminal-dark rounded-full h-1">
            <div
              className="bg-green-400 h-full rounded-full transition-all duration-150"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Mobile Scroll Indicator */}
          {isMobile && (
            <div className="mt-1 text-center text-amber-secondary text-xs">
              {"SCROLL: " + Math.round(scrollProgress) + "%"}
            </div>
          )}
        </div>
      </div>

      {/* Main Content - Mobile Optimized */}
      <div className="max-w-4xl mx-auto p-3 sm:p-6">
        {/* Classification Warning - Mobile Optimized */}
        {post.status === "classified" && (
          <div className="bg-red-400 bg-opacity-10 border border-red-400 rounded p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="text-red-400 text-base sm:text-lg font-bold mb-2">⚠️ CLASSIFIED DOCUMENT</div>
            <div className="text-red-300 text-xs sm:text-sm leading-relaxed">
              This document contains sensitive information. Unauthorized access or distribution is strictly prohibited.
              Access is logged and monitored. Ensure you have appropriate security clearance before proceeding.
            </div>
          </div>
        )}

        {/* Article Header - Mobile Optimized */}
        <div className="border border-amber-secondary rounded p-3 sm:p-6 mb-4 sm:mb-6">
          <div className="mb-4">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-primary mb-3 sm:mb-4 leading-tight">
              {post.title}
            </h1>

            {/* Metadata - Mobile Optimized */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-wrap items-start lg:items-center gap-2 lg:gap-4 text-xs sm:text-sm text-amber-secondary mb-3 sm:mb-4">
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                {post.category}
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2-7h-3V2h-2v2H8V2H6v2H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H3V9h14v11z" />
                </svg>
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
                {post.readTime}
              </span>
              <span className="flex items-center gap-2">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                </svg>
                by {post.author}
              </span>
            </div>
          </div>

          {/* Tags - Mobile Optimized */}
          <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
            {post.tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs bg-transparent border border-amber-secondary text-amber-primary px-2 sm:px-3 py-1 rounded hover:bg-amber-secondary hover:text-black transition-colors"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Abstract - Mobile Optimized */}
          <div className="bg-gray-900 bg-opacity-50 border border-amber-secondary/50 rounded p-3 sm:p-4">
            <h3 className="text-amber-primary font-bold mb-2 text-sm sm:text-base">EXECUTIVE SUMMARY</h3>
            <p className="text-amber-secondary text-xs sm:text-sm leading-relaxed">{post.excerpt}</p>
          </div>
        </div>

        {/* Article Content - Mobile Optimized */}
        <div className="border border-amber-secondary rounded p-3 sm:p-6 mb-4 sm:mb-6">
          <div className="prose prose-green max-w-none">
            <div className="text-amber-secondary leading-relaxed space-y-4 sm:space-y-6">
              <div className="whitespace-pre-line text-xs sm:text-sm font-mono">{post.content}</div>
            </div>
          </div>
        </div>

        {/* Action Buttons - Mobile Optimized */}
        <div className="border border-amber-secondary rounded p-3 sm:p-6">
          <h3 className="text-amber-primary font-bold mb-3 sm:mb-4 text-sm sm:text-base">DOCUMENT ACTIONS</h3>
          <div className={`grid gap-2 sm:gap-4 ${isMobile ? "grid-cols-1" : "grid-cols-2 lg:grid-cols-4"}`}>
            <button className="flex items-center justify-center gap-2 text-amber-primary border border-amber-secondary px-3 sm:px-4 py-2 sm:py-3 rounded hover:bg-amber-secondary hover:text-black transition-colors text-xs sm:text-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
              </svg>
              {"[DOWNLOAD_PDF]"}
            </button>
            <button className="flex items-center justify-center gap-2 text-amber-primary border border-amber-secondary px-3 sm:px-4 py-2 sm:py-3 rounded hover:bg-amber-secondary hover:text-black transition-colors text-xs sm:text-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.50-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z" />
              </svg>
              {"[SHARE_SECURE]"}
            </button>
            <button className="flex items-center justify-center gap-2 text-amber-primary border border-amber-secondary px-3 sm:px-4 py-2 sm:py-3 rounded hover:bg-amber-secondary hover:text-black transition-colors text-xs sm:text-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z" />
              </svg>
              {"[SAVE_TO_ARCHIVE]"}
            </button>
            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 text-amber-primary border border-amber-secondary px-3 sm:px-4 py-2 sm:py-3 rounded hover:bg-amber-secondary hover:text-black transition-colors text-xs sm:text-sm"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="flex-shrink-0">
                <path d="M19 7l-.867.5L12 11.5 5.867 7.5 5 7l7-4 7 4zM5 10l7 4 7-4v6l-7 4-7-4v-6z" />
              </svg>
              {"[RETURN_TO_DATABASE]"}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile-specific floating back button */}
      {isMobile && (
        <div className="fixed bottom-4 right-4 z-20">
          <button
            onClick={onClose}
            className="bg-green-400 text-black p-3 rounded-full shadow-lg hover:bg-green-300 transition-colors"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 7l-.867.5L12 11.5 5.867 7.5 5 7l7-4 7 4zM5 10l7 4 7-4v6l-7 4-7-4v-6z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
