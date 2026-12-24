import {
  Atom,
  BookOpen,
  GraduationCap,
  Home,
  Languages,
  Laptop,
} from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const SERVICES = [
  {
    icon: Home,
    title: 'Home Tuition in Secunderabad',
    desc: 'Verified tutors who come to your home across Secunderabad, teaching LKG to Class 12 with a plan tailored to your child&apos;s school and board.',
  },
  {
    icon: Laptop,
    title: 'Online Tutoring',
    desc: 'Live one-to-one online classes for students in Secunderabad who prefer flexible timings, with screen sharing, notes and recorded doubt-solving.',
  },
  {
    icon: BookOpen,
    title: 'CBSE, ICSE & State Board',
    desc: 'Board-specific tutoring aligned to the exact syllabus, marking scheme and paper pattern your child follows in their Secunderabad school.',
  },
  {
    icon: Atom,
    title: 'IIT-JEE & NEET Foundation',
    desc: 'Focused coaching in Physics, Chemistry, Maths and Biology to build a strong base for JEE, NEET and other competitive entrance exams.',
  },
  {
    icon: Languages,
    title: 'Spoken English & Communication',
    desc: 'Practical spoken English, grammar and confidence-building sessions for students and professionals across Secunderabad.',
  },
  {
    icon: GraduationCap,
    title: 'Degree & Competitive Exam Coaching',
    desc: 'Subject support for Degree students plus targeted preparation for competitive and government exams with experienced mentors.',
  },
]

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Home & Online Tutoring Services in Secunderabad"
          description="Narendar Home Tuitions Secunderabad offers home and online tutoring across all classes, boards and competitive exams, matched to each student's goals."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal
              key={service.title}
              delay={(i % 3) * 100}
              className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <span
                className="absolute right-5 top-5 font-serif text-5xl font-semibold text-secondary transition-colors group-hover:text-gold/20"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand/80 text-brand-foreground shadow-lg shadow-brand/20">
                <service.icon className="size-7" />
              </span>
              <h3 className="mb-2 text-xl font-semibold text-brand">{service.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
