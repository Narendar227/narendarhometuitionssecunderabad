import { Metadata } from 'next'
import { PageShell } from '@/components/site/page-shell'
import { PageHero } from '@/components/site/page-hero'
import { Areas } from '@/components/site/areas'

export const metadata: Metadata = {
  title: 'Service Zones in Secunderabad | Narendar Home Tuitions Secunderabad',
  description:
    'Explore the service zones of Narendar Home Tuitions Secunderabad. Find verified home tutors and online tutors in your Secunderabad neighborhood.',
  keywords: [
    'service zones Secunderabad',
    'home tuition areas Secunderabad',
    'Secunderabad neighborhoods',
    'home tutors near me Secunderabad',
    'Narendar Home Tuitions Secunderabad',
  ],
}

export default function ServiceZonesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Service Zones"
        title="Our Coverage Areas in Secunderabad"
        description="We proudly serve neighborhoods across Secunderabad and nearby areas. Our verified tutors are available in your locality to provide premium home and online tuition."
        breadcrumbItems={[
          { label: 'Services', href: '/services' },
          { label: 'Service Zones' },
        ]}
      />
      <Areas isHomepage={false} />
    </PageShell>
  )
}
