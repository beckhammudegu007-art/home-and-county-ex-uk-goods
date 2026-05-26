import Link from 'next/link'

interface PlaceholderProps {
  title: string
  description: string
  cta?: string
  ctaHref?: string
}

export default function PlaceholderPage({
  title,
  description,
  cta = 'Back to home',
  ctaHref = '/',
}: PlaceholderProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="max-w-5xl mx-auto px-4 py-20">
        <div className="rounded-3xl bg-white/90 dark:bg-gray-900/90 shadow-2xl border border-gray-200 dark:border-gray-800 p-10">
          <h1 className="text-4xl font-bold mb-4">{title}</h1>
          <p className="text-lg leading-relaxed mb-8">{description}</p>
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full bg-primary-600 px-6 py-3 text-white font-semibold shadow hover:bg-primary-700 transition"
          >
            {cta}
          </Link>
        </div>
      </div>
    </div>
  )
}
