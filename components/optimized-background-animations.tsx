"use client"

import { useEffect, useState, useMemo } from "react"

export default function OptimizedBackgroundAnimations() {
  const [isLowPerformance, setIsLowPerformance] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setPrefersReducedMotion(mediaQuery.matches)

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches)
    }

    mediaQuery.addEventListener("change", handleChange)

    // Performance monitoring
    const checkPerformance = () => {
      const metrics = (window as any).performanceMetrics
      if (metrics) {
        setIsLowPerformance(metrics.isLowPerformance)
      }
    }

    const interval = setInterval(checkPerformance, 2000)

    return () => {
      mediaQuery.removeEventListener("change", handleChange)
      clearInterval(interval)
    }
  }, [])

  const animationConfig = useMemo(() => {
    if (prefersReducedMotion) {
      return {
        particleCount: 0,
        animationDuration: 0,
        enableGlow: false,
      }
    }

    if (isLowPerformance) {
      return {
        particleCount: 20,
        animationDuration: 8,
        enableGlow: false,
      }
    }

    return {
      particleCount: 50,
      animationDuration: 4,
      enableGlow: true,
    }
  }, [isLowPerformance, prefersReducedMotion])

  if (prefersReducedMotion) {
    return <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800 -z-10" />
  }

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Optimized Grid Pattern */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 0, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 0, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          animation:
            animationConfig.animationDuration > 0
              ? `gridMove ${animationConfig.animationDuration}s linear infinite`
              : "none",
        }}
      />

     

      {/* Simplified Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-black/50 to-transparent" />

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) opacity(0.3); }
          50% { transform: translateY(-20px) opacity(0.8); }
        }
      `}</style>
    </div>
  )
}
