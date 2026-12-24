import Image from 'next/image'
import { GraduationCap, HeartHandshake, MapPin, Users } from 'lucide-react'
import { ScrollReveal } from './scroll-reveal'
import { SectionHeading } from './section-heading'

const STATS = [
  { icon: Users, value: '800+', label: 'Satisfied Families' },
  { icon: GraduationCap, value: '120+', label: 'Certified Tutors' },
  { icon: HeartHandshake, value: '15+', label: 'Years Excellence' },
  { icon: MapPin, value: '12+', label: 'Zones Covered' },
]

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <ScrollReveal className="relative order-2 lg:order-1">
          <div className="overflow-hidden rounded-[2rem] border border-border shadow-xl shadow-brand/5">
            <Image
              src="/images/about-learning.png"
              alt="Personalized one-to-one home tutoring at a student's home"
              width={720}
              height={640}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -right-4 -top-4 hidden rounded-2xl bg-brand px-5 py-4 text-brand-foreground shadow-xl sm:block">
            <p className="font-serif text-2xl font-semibold">Learn Today,</p>
            <p className="font-serif text-2xl font-semibold text-gold">Lead Tomorrow</p>
          </div>
        </ScrollReveal>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title="Trusted Home Tutors serving families across Secunderabad"
          />
          <ScrollReveal delay={80} className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
            <p>
              Narendar Home Tuitions Secunderabad is a locally rooted home tuition service dedicated to
              students across Secunderabad and its surrounding neighborhoods such as Padmarao Nagar,
              Warasiguda, Tarnaka, Marredpally and Trimulgherry. We connect families with verified,
              experienced tutors who teach at your home or online, exactly the way your child learns best.
            </p>
            <p>
              From LKG to Class 12 across CBSE, ICSE and State Board, along with IIT-JEE, NEET, Degree,
              Spoken English and competitive exam preparation, our Secunderabad tutors follow a structured,
              exam-focused approach. With regular assessments and one-to-one attention, we help students in
              Secunderabad build strong concepts, confidence and consistent academic results.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={160} className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-4 text-center shadow-sm"
              >
                <stat.icon className="mx-auto mb-2 size-6 text-gold" />
                <p className="font-serif text-2xl font-semibold text-brand">{stat.value}</p>
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
