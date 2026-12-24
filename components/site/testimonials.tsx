import { Quote, Star } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const TESTIMONIALS = [
  {
    name: 'Rathod Mohan',
    role: 'Parent',
    quote:
      'Excellent service. I took service from Narendar Home Tuitions and they sent an experienced tutor for my sister. Now my sister is improving a lot in her studies.',
    initials: 'RM',
  },
  {
    name: 'Shiva Ediga',
    role: 'Parent · Padmarao Nagar',
    quote:
      'Good home tutoring services in Padmarao Nagar. The tutor is experienced, punctual and explains every concept patiently. Highly recommended!',
    initials: 'SE',
  },
  {
    name: 'Apsar MD',
    role: 'Parent · Marredpally',
    quote:
      'Our Marredpally tutor is professional, caring and well prepared for every class. My child is now more confident and consistent with schoolwork.',
    initials: 'AM',
  },
  {
    name: 'Raghavendra',
    role: 'Parent · Class 10',
    quote:
      'We were struggling with maths and science in class 10. Narendar Home Tuitions sent us an experienced tutor who explained concepts patiently and gave regular tests. Results improved significantly!',
    initials: 'RG',
  },
  {
    name: 'Vamshi Goud',
    role: 'Tutor at Narendar',
    quote:
      'I had a great experience with Narendar Home Tuitions Secunderabad. This platform provides excellent home tuition opportunities near Tarnaka, Habsiguda, Nacharam and Malkajgiri. Being a tutor here, I am very happy.',
    initials: 'VG',
  },
  {
    name: 'Aditya',
    role: 'Parent · Grade 2',
    quote:
      'Good platform to get experienced tutors. I got a tutor from Narendar Home Tuitions for my small brother who is in grade 2. I noticed my brother increased academics from 70% to 85%. Excellent progress!',
    initials: 'AD',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-secondary/40 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Success Stories from Our Students and Parents"
          description="Real feedback from families whose children have transformed with Narendar Home Tuitions."
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={(i % 3) * 100}
              className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/5"
            >
              <Quote className="size-8 text-gold" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">“{t.quote}”</p>
              <div className="mt-5 flex items-center gap-1 text-gold" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="size-4 fill-current" />
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand font-semibold text-brand-foreground">
                  {t.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-brand">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
