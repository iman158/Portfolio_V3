"use client"

import { useState, useEffect } from "react"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isClicking, setIsClicking] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [trails, setTrails] = useState<Array<{ x: number; y: number; id: number; timestamp: number }>>([])
  const [scanlineOffset, setScanlineOffset] = useState(0)

  useEffect(() => {
    let trailId = 0
    let animationFrame: number

    const updateCursor = (e: MouseEvent) => {
      const newPosition = { x: e.clientX, y: e.clientY }
      setPosition(newPosition)

      // Add trail effect with timestamp
      setTrails((prev) => {
        const now = Date.now()
        const newTrail = { x: newPosition.x, y: newPosition.y, id: trailId++, timestamp: now }
        const updatedTrails = [newTrail, ...prev.filter((trail) => now - trail.timestamp < 500).slice(0, 8)]
        return updatedTrails
      })

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement
      const isInteractive =
        target.matches('button, a, input, textarea, select, [role="button"], [tabindex]') ||
        target.closest('button, a, input, textarea, select, [role="button"], [tabindex]')
      setIsHovering(!!isInteractive)
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Animate scanlines
    const animateScanlines = () => {
      setScanlineOffset((prev) => (prev + 1) % 20)
      animationFrame = requestAnimationFrame(animateScanlines)
    }

    document.addEventListener("mousemove", updateCursor)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    animationFrame = requestAnimationFrame(animateScanlines)

    return () => {
      document.removeEventListener("mousemove", updateCursor)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      cancelAnimationFrame(animationFrame)
    }
  }, [])

  return (
    <>
      <style jsx global>{`
        * {
          cursor: none !important;
        }
        
        .arpanet-cursor {
          position: fixed;
          pointer-events: none;
          z-index: 9999;
          font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
        }
        
        .cursor-trail {
          position: fixed;
          pointer-events: none;
          z-index: 9998;
        }

        .cursor-scanlines {
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 1px,
            rgba(255, 191, 0, 0.1) 1px,
            rgba(255, 191, 0, 0.1) 2px
          );
        }

        .cursor-flicker {
          animation: arpanet-flicker 0.1s infinite linear alternate;
        }

        @keyframes arpanet-flicker {
          0% { opacity: 1; }
          50% { opacity: 0.95; }
          100% { opacity: 1; }
        }

        .cursor-glow {
          filter: drop-shadow(0 0 3px #ffbf00) drop-shadow(0 0 6px #ff8c00) drop-shadow(0 0 9px #ff8c00);
        }
      `}</style>

      {/* Main ARPANET Cursor */}
      <div
        className="arpanet-cursor"
        style={{
          left: position.x - 16,
          top: position.y - 16,
          transform: `scale(${isClicking ? 0.7 : isHovering ? 1.3 : 1}) rotate(${isHovering ? "45deg" : "0deg"})`,
          transition: "transform 0.15s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        }}
      >
        {/* Terminal Block Cursor */}
        <div className="relative w-8 h-8">
          {/* Main cursor block */}
          <div
            className={`
            w-full h-full border-2 border-amber-400 bg-amber-400 bg-opacity-20 
            cursor-scanlines cursor-flicker cursor-glow
            ${isClicking ? "bg-opacity-60" : isHovering ? "bg-opacity-40" : "bg-opacity-20"}
          `}
          >
            {/* Inner terminal character */}
            <div className="w-full h-full flex items-center justify-center text-amber-400 text-xs font-bold">
              {isClicking ? "█" : isHovering ? "▓" : "░"}
            </div>
          </div>

          {/* Corner brackets for ARPANET style */}
          <div className="absolute -top-1 -left-1 w-3 h-3 border-l-2 border-t-2 border-amber-300"></div>
          <div className="absolute -top-1 -right-1 w-3 h-3 border-r-2 border-t-2 border-amber-300"></div>
          <div className="absolute -bottom-1 -left-1 w-3 h-3 border-l-2 border-b-2 border-amber-300"></div>
          <div className="absolute -bottom-1 -right-1 w-3 h-3 border-r-2 border-b-2 border-amber-300"></div>

          {/* Data transmission indicator */}
          {isHovering && (
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-amber-400 text-xs font-mono whitespace-nowrap cursor-glow">
              &gt;LINK_ACTIVE&lt;
            </div>
          )}

          {/* Click indicator */}
          {isClicking && (
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-amber-400 text-xs font-mono whitespace-nowrap cursor-glow">
              &gt;EXEC&lt;
            </div>
          )}
        </div>
      </div>

      {/* ARPANET Data Trails */}
      {trails.map((trail, index) => {
        const age = Date.now() - trail.timestamp
        const opacity = Math.max(0, 1 - age / 500)
        const scale = 0.9 - index * 0.08

        return (
          <div
            key={trail.id}
            className="cursor-trail"
            style={{
              left: trail.x - 12,
              top: trail.y - 12,
              opacity: opacity * 0.7,
              transform: `scale(${scale})`,
              transition: "opacity 0.1s ease-out",
            }}
          >
            <div className="relative w-6 h-6">
              {/* Trail block */}
              <div className="w-full h-full border border-amber-500 bg-amber-500 bg-opacity-10 cursor-scanlines">
                <div className="w-full h-full flex items-center justify-center text-amber-500 text-xs">
                  {index % 3 === 0 ? "·" : index % 3 === 1 ? "▪" : "▫"}
                </div>
              </div>

              {/* Mini corner brackets */}
              <div className="absolute -top-0.5 -left-0.5 w-2 h-2 border-l border-t border-amber-500 opacity-50"></div>
              <div className="absolute -top-0.5 -right-0.5 w-2 h-2 border-r border-t border-amber-500 opacity-50"></div>
              <div className="absolute -bottom-0.5 -left-0.5 w-2 h-2 border-l border-b border-amber-500 opacity-50"></div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-r border-b border-amber-500 opacity-50"></div>
            </div>
          </div>
        )
      })}

      {/* Data Transmission Lines */}
      {isHovering && trails.length > 0 && (
        <svg className="fixed top-0 left-0 pointer-events-none z-9997 w-full h-full" style={{ opacity: 0.3 }}>
          {trails.slice(0, 3).map((trail, index) => (
            <line
              key={`line-${trail.id}`}
              x1={position.x}
              y1={position.y}
              x2={trail.x}
              y2={trail.y}
              stroke="#ff8c00"
              strokeWidth="1"
              strokeDasharray="2,2"
              opacity={0.6 - index * 0.2}
            />
          ))}
        </svg>
      )}

      {/* Network Status Indicator */}
      <div
        className="fixed pointer-events-none z-9996 text-amber-400 text-xs font-mono"
        style={{
          left: position.x + 20,
          top: position.y - 30,
          opacity: isHovering ? 1 : 0,
          transition: "opacity 0.2s ease-in-out",
        }}
      >
        <div className="bg-black bg-opacity-80 border border-amber-500 px-2 py-1 cursor-glow">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
            <span>NET_ACTIVE</span>
          </div>
          <div className="text-xs text-amber-500">
            X:{Math.round(position.x)} Y:{Math.round(position.y)}
          </div>
        </div>
      </div>
    </>
  )
}
