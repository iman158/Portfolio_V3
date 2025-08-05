"use client"

import type React from "react"
import { useState, useEffect, useRef, useCallback } from "react"

interface ResponsiveTerminalProps {
  history: string[]
  onCommand: (command: string) => void
}

export default function ResponsiveTerminal({ history, onCommand }: ResponsiveTerminalProps) {
  const [input, setInput] = useState("")
  const [isMobile, setIsMobile] = useState(false)
  const [fontSize, setFontSize] = useState("text-sm")
  const inputRef = useRef<HTMLInputElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Detect device width and set font size
  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)

      if (width < 480) {
        setFontSize("text-xs")
      } else {
        setFontSize("text-sm")
      }
    }

    checkDevice()
    window.addEventListener("resize", checkDevice)
    return () => window.removeEventListener("resize", checkDevice)
  }, [])

  // Scroll terminal to bottom when history updates
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      const trimmed = input.trim()
      if (trimmed) {
        onCommand(trimmed)
        setInput("")
      }
    },
    [input, onCommand],
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Tab") {
        e.preventDefault()
        const commands = ["who", "finger", "projects", "ls", "skills", "blog", "mail", "help", "clear", "logout"]
        const match = commands.find((cmd) => cmd.startsWith(input.toLowerCase()))
        if (match) {
          setInput(match)
        }
      }
    },
    [input, setInput],
  )

  return (
    <div className="h-full flex flex-col bg-black">
      {/* Terminal Output */}
      <div
        ref={terminalRef}
        className={`flex-1 overflow-y-auto p-2 sm:p-4 ${fontSize} font-mono scrollbar-thin scrollbar-thumb-amber-secondary scrollbar-track-terminal-dark`}
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#ff8c00 #0d0d00",
        }}
      >
        {history.map((line, index) => (
          <div
            key={index}
            className={`${
              line.startsWith(">")
                ? "text-amber-primary font-bold terminal-glow"
                : line.includes("ERROR") || line.includes("Command not found")
                  ? "text-warning-red"
                  : line.includes("COMPLETE") || line.includes("READY") || line.includes("✓")
                    ? "text-amber-light"
                    : line.includes("ARPANET") || line.includes("═══")
                      ? "text-amber-primary"
                      : "text-amber-secondary"
            } leading-relaxed break-words`}
          >
            {line}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <form onSubmit={handleSubmit} className="border-t border-amber-secondary p-2 sm:p-4 bg-terminal-dark">
        <div className="flex items-center gap-2">
          <span className={`text-amber-primary ${fontSize} font-mono flex-shrink-0 terminal-glow`}>
            {isMobile ? "$" : "arpanet@tactical:~$"}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`flex-1 bg-transparent text-amber-primary ${fontSize} font-mono outline-none placeholder-amber-dark terminal-glow`}
            placeholder={isMobile ? "command..." : "Enter ARPAnet command..."}
            autoComplete="off"
            spellCheck="false"
            autoFocus
            aria-label="Terminal input"
          />
          <span className="text-amber-primary animate-pulse">█</span>
        </div>
      </form>

      {/* Mobile Command Suggestions */}
      {isMobile && (
        <div className="border-t border-amber-secondary p-2 flex flex-wrap gap-1 bg-terminal-dark">
          {["who", "projects", "skills", "blog", "mail", "clear"].map((cmd) => (
            <button
              key={cmd}
              onClick={() => {
                setInput(cmd)
                inputRef.current?.focus()
              }}
              className="px-2 py-1 text-xs bg-amber-secondary bg-opacity-20 text-amber-primary rounded border border-amber-secondary hover:bg-opacity-40 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
