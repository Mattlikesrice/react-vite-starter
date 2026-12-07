import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu, Sparkles, X } from "lucide-react"
import { btnPrimary, container } from "../lib/styles"

type NavItem = { to: string; label: string; end?: boolean }

const links: NavItem[] = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
      <div className="hidden border-b border-line bg-navy text-white sm:block">
        <div className={`${container} flex h-9 items-center justify-between text-xs`}>
          <span>React 19 · Vite · TypeScript</span>
          <span className="text-white/70">Tailwind CSS v4 starter</span>
        </div>
      </div>

      <div className={`${container} flex h-16 items-center justify-between gap-4`}>
        <Link to="/" className="flex items-center gap-2 no-underline" aria-label="Starter home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-navy">
            Starter
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 sm:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-semibold no-underline transition-colors ${
                  isActive ? "bg-tint text-brand" : "text-ink hover:text-brand"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden sm:block">
          <Link to="/about" className={btnPrimary}>
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink sm:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-surface sm:hidden">
          <nav aria-label="Mobile" className={`${container} flex flex-col gap-1 py-4`}>
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-base font-semibold no-underline ${
                    isActive ? "bg-tint text-brand" : "text-ink"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/about"
              onClick={() => setOpen(false)}
              className={`${btnPrimary} mt-2`}
            >
              Get started
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
