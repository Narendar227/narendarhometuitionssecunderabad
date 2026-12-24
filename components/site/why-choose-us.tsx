import {
  Award,
  BadgeCheck,
  BrainCircuit,
  CalendarClock,
  ClipboardCheck,
  IndianRupee,
  MapPin,
  UserRound,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const FEATURES = [
  {
    icon: MapPin,
    title: 'Local Secunderabad Tutors',
    desc: 'A dedicated network of tutors based in and around Secunderabad, ensuring punctual home visits and quick tutor replacements.',
  },
  {
    icon: BadgeCheck,
    title: 'Verified & Background-Checked',
    desc: 'Every tutor is screened for qualifications, teaching experience and identity so your family gets a trusted professional at home.',
  },
  {
    icon: UserRound,
    title: 'Personalized One-to-One Focus',
    desc: 'Undivided attention with a teaching pace and method mapped precisely to each student&apos;s ability and target board.',
  },
  {
    icon: CalendarClock,
    title: 'Flexible Home & Online Classes',
    desc: 'Choose home tuition across Secunderabad or online sessions, scheduled around school hours and your family routine.',
  },
  {
    icon: Award,
    title: 'Board & Competitive Expertise',
    desc: 'Specialist tutors for CBSE, ICSE, State Board plus IIT-JEE, NEET and foundation coaching that targets real exam outcomes.',
  },
  {
    icon: BrainCircuit,
    title: 'Concept-First Teaching',
    desc: 'We build strong fundamentals and problem-solving skills rather than rote learning, so results hold up under exam pressure.',
  },
  {
    icon: ClipboardCheck,
    title: 'Regular Progress Reports',
    desc: 'Frequent tests, homework reviews and parent updates keep you informed of your child&apos;s improvement at every stage.',
  },
  {
    icon: IndianRupee,
    title: 'Transparent, Fair Fees',
    desc: 'Clear pricing with no hidden charges and a free demo class, so Secunderabad families can decide with full confidence.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Why Families Choose Narendar Home Tuitions Secunderabad"
          description="Trusted by parents across Secunderabad for reliable tutors, structured teaching and measurable academic progress."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <ScrollReveal
              key={feature.title}
              delay={(i % 4) * 80}
              className="group h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-brand/5"
            >
              <span className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
                <feature.icon className="size-6" />
              </span>
              <h3 className="mb-1.5 text-lg font-semibold text-brand">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
