import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-bold">404</h1>
      <Link to="/" className="text-brand underline">
        홈으로
      </Link>
    </section>
  )
}
