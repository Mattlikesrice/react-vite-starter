import { Link } from "react-router-dom"
import { container } from "../lib/styles"

export default function NotFound() {
  return (
    <section className={`${container} py-24 text-center`}>
      <p className="font-display text-6xl font-extrabold text-brand">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-navy">Page not found</h1>
      <p className="mt-2 text-muted">
        The page you are looking for may have moved or no longer exists.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-lg bg-brand px-5 py-3 font-semibold text-white no-underline transition-colors hover:bg-brand-dark"
      >
        Back to Home
      </Link>
    </section>
  )
}
