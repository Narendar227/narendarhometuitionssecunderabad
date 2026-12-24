import Link from 'next/link'
import { MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const AREAS = [
  // Core Secunderabad Zones (nearest first)
  'Secunderabad',
  'Padmarao Nagar',
  'Warasiguda',
  'Chilkalguda',
  'Ramnagar',
  'Musheerabad',
  'Bholakpur',
  'Marredpally',
  'West Marredpally',
  'East Marredpally',
  'Trimulgherry',
  'Bowenpally',
  'Karkhana',
  'Tirumalgiri',
  'Sindhi Colony',
  'Patny',
  'Clock Tower',
  'Rasoolpura',
  'Prakash Nagar',
  'Begumpet',

  // North & North-East Secunderabad
  'Alwal',
  'Sainikpuri',
  'AS Rao Nagar',
  'ECIL',
  'Kapra',
  'Yapral',
  'Malkajgiri',
  'Neredmet',
  'Safilguda',
  'Vinayak Nagar',
  'Kushaiguda',
  'Cherlapally',
  'Moula Ali',

  // Tarnaka & University Belt
  'Tarnaka',
  'Habsiguda',
  'Nacharam',
  'Mettuguda',
  'Lalaguda',
  'Ramanthapur',
  'Uppal',
  'Osmania University',
  'Vidyanagar',
  'Amberpet',
  'Golnaka',
  'Nallakunta',
  'Barkatpura',

  // Central connectivity
  'Kachiguda',
  'Chikkadpally',
  'Himayatnagar',
  'Narayanguda',
  'Domalguda',
  'Ashok Nagar',
  'Ameerpet',
  'SR Nagar',
  'Sanath Nagar',
]

export function Areas({ isHomepage = true }: { isHomepage?: boolean }) {
  // Show only 12 areas on homepage, all on dedicated page
  const displayAreas = isHomepage ? AREAS.slice(0, 12) : AREAS

  return (
    <section id="areas" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Service Zones"
          title={isHomepage ? 'Serving Home Tuition Across Secunderabad' : 'Home Tuition Coverage Across Secunderabad'}
          description={isHomepage
            ? 'Narendar Home Tuitions Secunderabad provides home and online tutoring across all major neighborhoods around Secunderabad. Click Explore More to see our complete service zones.'
            : 'Narendar Home Tuitions Secunderabad serves neighborhoods across Secunderabad and its surrounding areas, from Padmarao Nagar and Warasiguda to Alwal, Tarnaka and Marredpally. Wherever you are near Secunderabad, our verified tutors are available for premium home tuition.'
          }
          className="mx-auto"
        />

        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {displayAreas.map((area, i) => (
            <ScrollReveal
              key={area}
              delay={(i % 3) * 80}
              className="group flex items-center gap-2 rounded-xl border border-border bg-card p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
            >
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <MapPin className="size-4" />
              </span>
              <span className="text-sm font-medium text-brand">{area}</span>
            </ScrollReveal>
          ))}
        </div>

        {isHomepage && (
          <ScrollReveal delay={200} className="mt-10 flex justify-center">
            <Button
              render={<Link href="/services-zones" />}
              className="h-12 gap-2 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-lg shadow-brand/20 hover:bg-brand/90"
            >
              Explore More Service Zones
              <ArrowRight className="size-5" />
            </Button>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
