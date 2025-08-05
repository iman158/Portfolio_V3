"use client"

import { useState, useEffect, useCallback, useMemo, Suspense, lazy } from "react"
import PerformanceMonitor from "@/components/performance-monitor"
import AdaptiveLayout from "@/components/adaptive-layout"
import ResponsiveTerminal from "@/components/responsive-terminal"
import OptimizedBackgroundAnimations from "@/components/optimized-background-animations"
import CustomCursor from "@/components/custom-cursor"

// Lazy load heavy components
const AboutSection = lazy(() => import("@/components/about-section"))
const ProjectsSection = lazy(() => import("@/components/projects-section"))
const SkillsSection = lazy(() => import("@/components/skills-section"))
const ContactSection = lazy(() => import("@/components/contact-section"))
const BlogSection = lazy(() => import("@/components/blog-section"))

// Loading component
const SectionLoader = () => (
  <div className="flex items-center justify-center h-full">
    <div className="text-amber-primary animate-pulse">Loading...</div>
  </div>
)

export default function Portfolio() {
  const [currentSection, setCurrentSection] = useState("home")
  const [isMobile, setIsMobile] = useState(false)
  const [isTablet, setIsTablet] = useState(false)
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "ARPANET TERMINAL INTERFACE INITIALIZED",
    "Connection established to TACTICAL.ARPA.MIL",
    "User authentication: VERIFIED",
    "Welcome to the network, Operative.",
    "",
    'Type "help" for available commands',
  ])

  // Enhanced responsive detection with debouncing
  useEffect(() => {
    let timeoutId: NodeJS.Timeout

    const checkDevice = () => {
      const width = window.innerWidth
      setIsMobile(width < 768)
      setIsTablet(width >= 768 && width < 1024)
    }

    const debouncedCheck = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(checkDevice, 100)
    }

    checkDevice()
    window.addEventListener("resize", debouncedCheck)
    return () => {
      window.removeEventListener("resize", debouncedCheck)
      clearTimeout(timeoutId)
    }
  }, [])

  // Optimized command handler with memoization
  const handleCommand = useCallback((command: string) => {
    const cmd = command.toLowerCase().trim()

    const commandMap: Record<string, () => void> = {
      help: () =>
        addToHistory([
          "> " + command,
          "",
          "ARPANET COMMAND INTERFACE",
          "═══════════════════════════════════",
          "  who       - Display user profile",
          "  projects  - List active projects",
          "  skills    - Show technical capabilities",
          "  blog      - Access research database",
          "  mail      - Open communication channel",
          "  finger    - User information lookup",
          "  ls        - List directory contents",
          "  clear     - Clear terminal buffer",
          "  logout    - Return to main menu",
          "",
          "System ready for input.",
        ]),
      sitrep: () => commandMap.help(),
      who: () => {
        setCurrentSection("about")
        addToHistory(["> " + command, "Accessing user database...", "USER PROFILE RETRIEVED", ""])
      },
      finger: () => commandMap.who(),
      projects: () => {
        setCurrentSection("projects")
        addToHistory(["> " + command, "Scanning project directories...", "PROJECT LIST COMPILED", ""])
      },
      ls: () => commandMap.projects(),
      skills: () => {
        setCurrentSection("skills")
        addToHistory(["> " + command, "Analyzing system capabilities...", "SKILL ASSESSMENT COMPLETE", ""])
      },
      blog: () => {
        addToHistory([
          "> " + command,
          "Connecting to research database...",
          "Opening secure channel to blog.arpa.mil",
          "Connection established.",
          "",
        ])
        const blogUrl = window.location.origin + "/blog"
        window.open(blogUrl, "_blank", "noopener,noreferrer")
      },
      mail: () => {
        setCurrentSection("contact")
        addToHistory(["> " + command, "Initializing mail system...", "MAIL INTERFACE READY", ""])
      },
      clear: () => setTerminalHistory([]),
      logout: () => {
        setCurrentSection("home")
        addToHistory(["> " + command, "Returning to main directory...", "Ready for new session.", ""])
      },
      home: () => commandMap.logout(),
      exit: () => commandMap.logout(),
    }

    const addToHistory = (lines: string[]) => {
      setTerminalHistory((prev) => [...prev, ...lines])
    }

    const handler = commandMap[cmd]
    if (handler) {
      handler()
    } else {
      addToHistory(["> " + command, `Command not found: ${command}`, 'Type "help" for available commands.', ""])
    }
  }, [])

  // Memoized section title
  const sectionTitle = useMemo(() => {
    const titles: Record<string, string> = {
      home: "ARPANET TERMINAL ACCESS",
      about: "USER PROFILE DATABASE",
      projects: "PROJECT DIRECTORY",
      skills: "SYSTEM CAPABILITIES",
      blog: "RESEARCH DATABASE ACCESS",
      contact: "MAIL SYSTEM INTERFACE",
    }
    return titles[currentSection] || "ARPANET TERMINAL ACCESS"
  }, [currentSection])

  const handleBlogClick = useCallback(() => {
    const blogUrl = window.location.origin + "/blog"
    window.open(blogUrl, "_blank", "noopener,noreferrer")
    setTerminalHistory((prev) => [
      ...prev,
      "> blog",
      "Opening research database in new session...",
      "Database access granted.",
      "",
    ])
  }, [])

  // Render section content with lazy loading
  const renderSectionContent = () => {
    const sectionProps = { onCommand: handleCommand }

    switch (currentSection) {
      case "about":
        return (
          <Suspense fallback={<SectionLoader />}>
            <AboutSection {...sectionProps} />
          </Suspense>
        )
      case "projects":
        return (
          <Suspense fallback={<SectionLoader />}>
            <ProjectsSection {...sectionProps} />
          </Suspense>
        )
      case "skills":
        return (
          <Suspense fallback={<SectionLoader />}>
            <SkillsSection {...sectionProps} />
          </Suspense>
        )
      case "blog":
        return (
          <Suspense fallback={<SectionLoader />}>
            <BlogSection {...sectionProps} />
          </Suspense>
        )
      case "contact":
        return (
          <Suspense fallback={<SectionLoader />}>
            <ContactSection {...sectionProps} />
          </Suspense>
        )
      default:
        return (
          <div className="p-4 sm:p-6 h-full flex flex-col justify-center items-center text-center">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 text-amber-primary animate-pulse terminal-glow">
                ARPANET TERMINAL ACCESS
              </h1>
              <div className="text-sm sm:text-base lg:text-lg text-amber-secondary space-y-2">
                <p>[CONNECTION STATUS: ESTABLISHED]</p>
                <p>[TERMINAL: READY]</p>
                <p>[USER: AUTHENTICATED]</p>
              </div>
            </div>

            <div className="text-amber-secondary text-xs sm:text-sm mb-4">
              {isMobile ? "Use navigation or terminal" : "Use navigation buttons or terminal commands to explore"}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-4 w-full max-w-xs sm:max-w-md">
              {[
                { cmd: "who", label: "WHO" },
                { cmd: "projects", label: "PROJECTS" },
                { cmd: "skills", label: "SKILLS" },
                { cmd: "blog", label: "BLOG", onClick: handleBlogClick },
                { cmd: "mail", label: "MAIL" },
              ].map(({ cmd, label, onClick }) => (
                <button
                  key={cmd}
                  onClick={onClick || (() => handleCommand(cmd))}
                  className={`
                  bg-transparent border border-amber-secondary text-amber-primary 
                  px-2 sm:px-4 py-2 rounded text-xs sm:text-sm
                  hover:bg-amber-secondary hover:text-black 
                  transition-all duration-300 
                  hover:shadow-lg hover:shadow-amber-secondary/50 
                  h-8 sm:h-12 w-full terminal-glow
                  ${cmd === "mail" ? "col-span-2" : ""}
                `}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )
    }
  }

  return (
    <AdaptiveLayout>
      <CustomCursor />
      <PerformanceMonitor />

      <div className="min-h-screen bg-black text-amber-primary font-mono overflow-hidden flex flex-col scanlines">
        {/* Optimized Background */}
        <OptimizedBackgroundAnimations />

        {/* Responsive Header */}
        <header className="relative z-20 bg-terminal-bg bg-opacity-90 border-b border-amber-secondary px-2 sm:px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="text-amber-primary font-bold text-xs sm:text-sm">ARPANET@TACTICAL</div>
            <div className="text-amber-secondary text-xs hidden sm:block">
              {new Date().toLocaleString()} | USER: AUTHENTICATED | STATUS: ONLINE
            </div>
            <div className="text-amber-secondary text-xs sm:hidden">AUTH | ONLINE</div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="text-amber-secondary text-xs hidden md:block">NODE: {currentSection.toUpperCase()}</div>

            {/* Social Links */}
            <div className="flex items-center gap-1 sm:gap-2">
              {[
                {
                  href: "https://linkedin.com/in/iman158",
                  title: "LinkedIn",
                  path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
                },
                {
                  href: "https://github.com/iman158",
                  title: "GitHub",
                  path: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
                },
                {
                  href: "https://instagram.com/iman158_security",
                  title: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                },
              ].map(({ href, title, path }) => (
                <a
                  key={title}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-5 h-5 sm:w-6 sm:h-6 border border-amber-secondary rounded flex items-center justify-center hover:bg-amber-secondary hover:text-black transition-all"
                  title={title}
                >
                  <svg width="10" height="10" className="sm:w-3 sm:h-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-primary rounded-full animate-pulse"></div>
              <span className="text-amber-primary text-xs sm:text-sm">ONLINE</span>
            </div>
          </div>
        </header>

        {/* Adaptive Main Interface */}
        {isMobile ? (
          // Mobile Layout
          <div className="relative z-10 flex-1 flex flex-col gap-2 p-2 overflow-y-auto">
            {/* Mobile Navigation */}
            <nav className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded p-3 h-[120px] shadow-lg shadow-amber-secondary/20">
              <div className="text-amber-primary text-xs font-bold mb-2">NAVIGATION</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { cmd: "who", section: "about", label: "WHO" },
                  { cmd: "projects", section: "projects", label: "PROJECTS" },
                  { cmd: "skills", section: "skills", label: "SKILLS" },
                  { cmd: "blog", section: "blog", label: "BLOG", onClick: handleBlogClick },
                  { cmd: "mail", section: "contact", label: "MAIL" },
                ].map(({ cmd, section, label, onClick }) => (
                  <button
                    key={cmd}
                    onClick={onClick || (() => handleCommand(cmd))}
                    className={`text-xs px-2 py-1 rounded border transition-colors h-8 w-full ${
                      currentSection === section
                        ? "bg-amber-secondary text-black border-amber-secondary"
                        : "border-amber-secondary text-amber-primary hover:bg-amber-secondary hover:text-black"
                    } ${cmd === "mail" ? "col-span-2" : ""}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </nav>

            {/* Mobile Main Content */}
            <main className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded flex-1 shadow-lg shadow-amber-secondary/20">
              <div className="bg-terminal-dark px-4 py-2 border-b border-amber-secondary flex items-center justify-between">
                <span className="text-amber-primary text-sm font-bold">{sectionTitle}</span>
                <div className="text-amber-secondary text-xs">MOBILE</div>
              </div>
              <div className="h-full overflow-hidden">{renderSectionContent()}</div>
            </main>

            {/* Mobile Terminal */}
            <div className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded h-64 overflow-hidden shadow-lg shadow-amber-secondary/20">
              <div className="bg-terminal-dark px-4 py-2 border-b border-amber-secondary flex items-center gap-2">
                <div className="w-2 h-2 bg-warning-red rounded-full"></div>
                <div className="w-2 h-2 bg-amber-bright rounded-full"></div>
                <div className="w-2 h-2 bg-phosphor-green rounded-full"></div>
                <span className="ml-2 text-amber-primary text-xs">ARPANET@tactical:~$</span>
              </div>
              <ResponsiveTerminal history={terminalHistory} onCommand={handleCommand} />
            </div>
          </div>
        ) : (
          // Desktop/Tablet Layout
          <div className="relative z-10 flex-1 grid grid-cols-12 gap-2 p-2">
            {/* Navigation Panel */}
            <nav className="col-span-12 row-span-1">
              <div className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded h-[72px] p-2 shadow-lg shadow-amber-secondary/20">
                <div className="text-amber-primary text-xs font-bold mb-1">NAVIGATION</div>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { cmd: "who", section: "about", label: "WHO" },
                    { cmd: "projects", section: "projects", label: "PROJECTS" },
                    { cmd: "skills", section: "skills", label: "SKILLS" },
                    { cmd: "blog", section: "blog", label: "BLOG", onClick: handleBlogClick },
                    { cmd: "mail", section: "contact", label: "MAIL" },
                  ].map(({ cmd, section, label, onClick }) => (
                    <button
                      key={cmd}
                      onClick={onClick || (() => handleCommand(cmd))}
                      className={`text-xs px-2 py-1 rounded border transition-colors h-9 w-full ${
                        currentSection === section
                          ? "bg-amber-secondary text-black border-amber-secondary"
                          : "border-amber-secondary text-amber-primary hover:bg-amber-secondary hover:text-black"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </nav>

            {/* Terminal */}
            <div className="col-span-6 row-span-3">
              <div className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded h-full overflow-hidden shadow-lg shadow-amber-secondary/20">
                <div className="bg-terminal-dark px-4 py-2 border-b border-amber-secondary flex items-center gap-2">
                  <div className="w-3 h-3 bg-warning-red rounded-full"></div>
                  <div className="w-3 h-3 bg-amber-bright rounded-full"></div>
                  <div className="w-3 h-3 bg-phosphor-green rounded-full"></div>
                  <span className="ml-2 text-amber-primary text-sm">ARPANET@tactical:~$</span>
                </div>
                <ResponsiveTerminal history={terminalHistory} onCommand={handleCommand} />
              </div>
            </div>

            {/* Main Content */}
            <main className="col-span-6 row-span-3">
              <div className="bg-terminal-bg bg-opacity-80 backdrop-blur-sm border border-amber-secondary rounded h-full shadow-lg shadow-amber-secondary/20">
                <div className="bg-terminal-dark px-4 py-2 border-b border-amber-secondary flex items-center justify-between">
                  <span className="text-amber-primary text-sm font-bold">{sectionTitle}</span>
                  <div className="text-amber-secondary text-xs">NODE: {currentSection.toUpperCase()}</div>
                </div>
                <div className="h-full overflow-hidden">{renderSectionContent()}</div>
              </div>
            </main>
          </div>
        )}
      </div>
    </AdaptiveLayout>
  )
}
