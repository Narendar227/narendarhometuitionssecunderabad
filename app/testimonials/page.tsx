import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Testimonials } from '@/components/site/testimonials'

export const metadata: Metadata = {
  title: 'Testimonials',
  description:
    'Read real feedback from Secunderabad families whose children learn with Narendar Home Tuitions Secunderabad.',
}

export default function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Testimonials"
        title="What parents say about us"
        description="Real feedback from families across Secunderabad whose children learn with Narendar Home Tuitions Secunderabad."
        breadcrumbItems={[{ label: 'Testimonials' }]}
      />
      <Testimonials />
    </PageShell>
  )
}
