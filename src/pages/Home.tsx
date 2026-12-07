import { Link } from "react-router-dom"
import { ArrowRight, Blocks, Palette, ShieldCheck, Zap } from "lucide-react"
import { btnPrimary, btnSecondary, container } from "../lib/styles"

const features = [
  {
    icon: Zap,
    title: "Fast by default",
    body: "Vite dev server with instant HMR and an optimized production build.",
  },
  {
    icon: Blocks,
    title: "Typed end to end",
    body: "React 19 and TypeScript with strict checking and shared data types.",
  },
  {
    icon: Palette,
    title: "Token-driven design",
    body: "Tailwind v4 theme tokens for color, type, and spacing in one file.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible patterns",
    body: "Skip link, focus styles, labeled controls, and reduced-motion support.",
  },
]

const tokens = [
  { name: "brand", value: "#0000cc" },
  { name: "navy", value: "#0b1533" },
  { name: "sun", value: "#ffc72c" },
  { name: "accent", value: "#d7261e" },
  { name: "cream", value: "#faf6ee" },
  { name: "ink", value: "#16213a" },
]

const stack = ["React 19", "Vite", "TypeScript", "React Router", "Tailwind CSS v4", "Lucide icons"]

export default function Home() {
  return (
    <>
      <section className="overflow-hidden border-b border-line bg-cream">
        <div className={`${container} grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2`}>
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-tint px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">
              React + Vite + TypeScript
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
              A clean start for
              <br />
              <span className="text-brand">your next web app.</span>
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              Routing, typed components, and a token-driven design system already
              wired up — so you can skip the setup and build the thing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/about" className={btnPrimary}>
                Explore the starter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/about" className={btnSecondary}>
                See the stack
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-navy p-6 shadow-lg">
            <p className="font-mono text-xs text-white/50">src/index.css</p>
            <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-white/90">{`@theme {
  --color-brand: #0000cc;
  --color-navy: #0b1533;
  --color-sun: #ffc72c;
  --color-accent: #d7261e;
  --font-display: "Archivo", sans-serif;
  --font-sans: "Source Sans 3", sans-serif;
}`}</pre>
            <p className="mt-4 text-xs text-white/50">
              Add a token once, use it as a Tailwind utility everywhere.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className={`${container} grid gap-6 py-10 sm:grid-cols-2 lg:grid-cols-4`}>
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-tint text-brand">
                <f.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-ink">{f.title}</p>
                <p className="text-sm leading-relaxed text-muted">{f.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={`${container} py-14 sm:py-20`}>
        <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Design tokens</h2>
        <p className="mt-1 max-w-2xl text-muted">
          The palette below lives in <code className="font-mono text-sm text-ink">src/index.css</code>.
          Rename the values, keep the utility names.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {tokens.map((t) => (
            <div key={t.name} className="rounded-xl border border-line bg-surface p-3 shadow-sm">
              <div
                className="h-16 rounded-lg border border-line"
                style={{ backgroundColor: t.value }}
                aria-hidden="true"
              />
              <p className="mt-2 text-sm font-semibold text-ink">{t.name}</p>
              <p className="font-mono text-xs text-muted">{t.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-surface">
        <div className={`${container} flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center`}>
          <div>
            <h2 className="text-2xl font-extrabold text-navy">What is inside</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line bg-cream px-3 py-1 text-sm font-semibold text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <Link to="/about" className={btnPrimary}>
            Read the details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  )
}
