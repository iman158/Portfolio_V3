"use client"

import { useState, useEffect, type ReactNode } from "react"

interface AdaptiveLayoutProps {
  children: ReactNode
}

interface ViewportInfo {
  width: number
  height: number
  isMobile: boolean
  isTablet: boolean
  isDesktop: boolean
  orientation: "portrait" | "landscape"
  devicePixelRatio: number
}

export default function AdaptiveLayout({ children }: AdaptiveLayoutProps) {
  const [viewport, setViewport] = useState<ViewportInfo>({
    width: 1920,
    height: 1080,
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    orientation: "landscape",
    devicePixelRatio: 1,
  })

  useEffect(() => {
    const updateViewport = () => {
      const width = window.innerWidth
      const height = window.innerHeight
      const isMobile = width < 768
      const isTablet = width >= 768 && width < 1024
      const isDesktop = width >= 1024

      setViewport({
        width,
        height,
        isMobile,
        isTablet,
        isDesktop,
        orientation: width > height ? "landscape" : "portrait",
        devicePixelRatio: window.devicePixelRatio || 1,
      })
    }

    updateViewport()
    window.addEventListener("resize", updateViewport)
    window.addEventListener("orientationchange", updateViewport)

    return () => {
      window.removeEventListener("resize", updateViewport)
      window.removeEventListener("orientationchange", updateViewport)
    }
  }, [])

  // CSS custom properties for responsive design
  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--viewport-width", `${viewport.width}px`)
    root.style.setProperty("--viewport-height", `${viewport.height}px`)
    root.style.setProperty("--device-pixel-ratio", viewport.devicePixelRatio.toString())

    // Dynamic font scaling
    const baseFontSize = viewport.isMobile ? 14 : viewport.isTablet ? 15 : 16
    root.style.setProperty("--base-font-size", `${baseFontSize}px`)

    // Dynamic spacing
    const baseSpacing = viewport.isMobile ? 0.5 : viewport.isTablet ? 0.75 : 1
    root.style.setProperty("--spacing-multiplier", baseSpacing.toString())
  }, [viewport])

  return (
    <div
      className={`
        min-h-screen transition-all duration-300
        ${viewport.isMobile ? "text-sm" : viewport.isTablet ? "text-base" : "text-base"}
      `}
      data-viewport={`${viewport.width}x${viewport.height}`}
      data-device-type={viewport.isMobile ? "mobile" : viewport.isTablet ? "tablet" : "desktop"}
      data-orientation={viewport.orientation}
    >
      {children}
    </div>
  )
}
