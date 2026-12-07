import { Link } from "react-router-dom"
import { container } from "../lib/styles"

const explore = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
]

const stack = ["React 19", "Vite", "TypeScript", "React Router", "Tailwind CSS v4", "Lucide"]

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3`}>
        <div>
          <p className="font-display text-2xl font-extrabold leading-tight">
            A small,
            <br />
            opinionated starter.
          </p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Routing, typed components, and a token-driven design system you can
            rename and make your own.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-sun">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {explore.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/80 no-underline hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide text-sun">Stack</h2>
          <ul className="mt-3 space-y-2 text-sm text-white/80">
            {stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div
          className={`${container} flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/60 sm:flex-row`}
        >
          <p>Use this template, then rename the package.</p>
          <p>Built with React, Vite, TypeScript, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
