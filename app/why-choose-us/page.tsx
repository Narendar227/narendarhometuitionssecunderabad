import type { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { WhyChooseUs } from '@/components/site/why-choose-us'

export const metadata: Metadata = {
  title: 'Why Choose Us',
  description:
    'Discover why families across Secunderabad trust Narendar Home Tuitions Secunderabad — verified tutors, one-to-one learning, flexible timings and measurable academic progress.',
}

export default function WhyChooseUsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Why Choose Us"
        title="Why parents trust Narendar Home Tuitions Secunderabad"
        description="We combine verified tutors with a proven learning system designed to deliver real, measurable results for Secunderabad students."
        breadcrumbItems={[{ label: 'Why Choose Us' }]}
      />
      <WhyChooseUs />
    </PageShell>
  )
}
