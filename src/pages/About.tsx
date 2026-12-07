import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import { btnPrimary, container } from "../lib/styles"

const pieces = [
  { name: "Vite", body: "Dev server, HMR, and production bundling." },
  { name: "React 19", body: "Component model with the current runtime." },
  { name: "TypeScript", body: "Strict checking via tsconfig and tsc --noEmit." },
  { name: "React Router", body: "Nested routes with a shared layout." },
  { name: "Tailwind v4", body: "CSS-first configuration through @theme tokens." },
  { name: "Lucide", body: "Consistent, tree-shaken SVG icons." },
]

const structure = `src/
  components/   Layout, Navbar, Footer
  pages/        Home, About, NotFound
  lib/          styles.ts (shared class strings)
  index.css     Tailwind import + design tokens
  main.tsx      router entry
  App.tsx       routes`

export default function About() {
  return (
    <section className={`${container} py-12 sm:py-16`}>
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand no-underline hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back home
      </Link>

      <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">About this starter</h1>
      <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
        A small, opinionated base for personal and school projects. It keeps the
        pieces that are always needed and leaves the rest to you.
      </p>

      <h2 className="mt-12 text-2xl font-extrabold text-navy">What is inside</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pieces.map((p) => (
          <div key={p.name} className="rounded-xl border border-line bg-surface p-5 shadow-sm">
            <p className="font-display text-lg font-bold text-navy">{p.name}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{p.body}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-extrabold text-navy">Project structure</h2>
      <pre className="mt-4 overflow-x-auto rounded-xl border border-line bg-navy p-5 font-mono text-sm leading-relaxed text-white/90">
        {structure}
      </pre>

      <h2 className="mt-12 text-2xl font-extrabold text-navy">Conventions</h2>
      <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 leading-relaxed text-muted">
        <li>
          Add design tokens under <code className="font-mono text-sm text-ink">@theme</code> in{" "}
          <code className="font-mono text-sm text-ink">src/index.css</code>; utilities are generated
          automatically.
        </li>
        <li>
          Reuse the class strings in <code className="font-mono text-sm text-ink">src/lib/styles.ts</code>{" "}
          for buttons, fields, and chips.
        </li>
        <li>Each page owns exactly one h1; the layout provides the skip link and main landmark.</li>
        <li>
          Route titles live in <code className="font-mono text-sm text-ink">src/components/Layout.tsx</code>.
        </li>
      </ul>

      <div className="mt-10">
        <Link to="/" className={btnPrimary}>
          Start building
        </Link>
      </div>
    </section>
  )
}
