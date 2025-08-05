"use client"

import { useEffect, useState } from "react"

interface PerformanceMetrics {
  fps: number
  memoryUsage: number
  loadTime: number
  isLowPerformance: boolean
}

export default function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    memoryUsage: 0,
    loadTime: 0,
    isLowPerformance: false,
  })

  useEffect(() => {
    let frameCount = 0
    let lastTime = performance.now()
    let animationId: number

    const measurePerformance = () => {
      frameCount++
      const currentTime = performance.now()

      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime))

        // Memory usage
        const memoryUsage = (performance as any).memory
          ? ((performance as any).memory.usedJSHeapSize / (performance as any).memory.jsHeapSizeLimit) * 100
          : 0

        // Determine if device is low performance
        const isLowPerformance = fps < 30 || memoryUsage > 80 || navigator.hardwareConcurrency < 4

        setMetrics({
          fps,
          memoryUsage,
          loadTime: performance.now(),
          isLowPerformance,
        })

        frameCount = 0
        lastTime = currentTime
      }

      animationId = requestAnimationFrame(measurePerformance)
    }

    animationId = requestAnimationFrame(measurePerformance)

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId)
      }
    }
  }, [])

  // Expose metrics globally for other components
  useEffect(() => {
    ;(window as any).performanceMetrics = metrics
  }, [metrics])

  return null // This is a monitoring component, no UI
}
