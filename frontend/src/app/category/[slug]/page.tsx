import PlaceholderPage from '@/components/PlaceholderPage'

const categories = ['all', 'electronics', 'furniture', 'fashion', 'kitchenware', 'shoes', 'kids', 'appliances', 'gaming']

export function generateStaticParams() {
  return categories.map((slug) => ({ slug }))
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const slug = params.slug.toLowerCase()
  const title = slug === 'all' ? 'All Categories' : `${slug.charAt(0).toUpperCase()}${slug.slice(1)}`

  return (
    <PlaceholderPage
      title={`${title} — Coming Soon`}
      description={`This category page is under construction. Check back soon for products from our ${title} collection.`}
      cta="Return home"
      ctaHref="/"
    />
  )
}
