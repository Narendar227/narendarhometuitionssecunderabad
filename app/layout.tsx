import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans, Fraunces } from 'next/font/google'
import './globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
})

const siteUrl = 'https://narendarhometuitions.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Home Tutors in Secunderabad | Narendar Home Tuitions Secunderabad',
    template: '%s | Narendar Home Tuitions Secunderabad',
  },
  description:
    'Looking for experienced home tutors in Secunderabad? Narendar Home Tuitions provides verified home tutors and online tutors for LKG to 12th, CBSE, ICSE, State Board, IIT-JEE, NEET, Degree, Spoken English, and competitive exams.',
  keywords: [
    'home tutors Secunderabad',
    'home tuition Secunderabad',
    'online tutors Secunderabad',
    'private tutors Secunderabad',
    'CBSE tuition Secunderabad',
    'ICSE home tuition Secunderabad',
    'IIT-JEE coaching Secunderabad',
    'NEET home tuition Secunderabad',
    'spoken English classes Secunderabad',
    'best home tutors Secunderabad',
    'Narendar Home Tuitions Secunderabad',
  ],
  authors: [{ name: 'Narendar Home Tuitions' }],
  creator: 'Narendar Home Tuitions',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Narendar Home Tuitions Secunderabad',
    title: 'Home Tutors in Secunderabad | Narendar Home Tuitions Secunderabad',
    description:
      'Verified home tutors and online tutors in Secunderabad for LKG to 12th, CBSE, ICSE, State Board, IIT-JEE, NEET, Degree, Spoken English, and competitive exams. Learn Today, Lead Tomorrow.',
    images: [
      {
        url: '/images/narendar-logo.png',
        width: 1536,
        height: 1024,
        alt: 'Narendar Home Tuitions Secunderabad logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Home Tutors in Secunderabad | Narendar Home Tuitions Secunderabad',
    description:
      'Verified home tutors and online tutors in Secunderabad for LKG to 12th, CBSE, ICSE, State Board, IIT-JEE, NEET and more.',
    images: ['/images/narendar-logo.png'],
  },
  icons: {
    icon: '/images/narendar-logo.png',
    apple: '/images/narendar-logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#08285e',
  width: 'device-width',
  initialScale: 1,
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}#business`,
  name: 'Narendar Home Tuitions Secunderabad',
  image: `${siteUrl}/images/narendar-logo.png`,
  url: siteUrl,
  telephone: '+91-6304079622',
  slogan: 'Learn Today, Lead Tomorrow',
  description:
    'Verified home tutors and online tutors in Secunderabad for LKG to 12th, CBSE, ICSE, State Board, IIT-JEE, NEET, Degree, Spoken English, and competitive exams.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '11-3-357/28/3, Madhura Nagar Colony, Warasiguda, Padmarao Nagar',
    addressLocality: 'Secunderabad',
    addressRegion: 'Telangana',
    postalCode: '500061',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 17.41884030,
    longitude: 78.51004850,
  },
  areaServed: [
    'Secunderabad',
    'Padmarao Nagar',
    'Warasiguda',
    'Tarnaka',
    'Habsiguda',
    'Nacharam',
    'Marredpally',
    'Trimulgherry',
    'Bowenpally',
    'Sainikpuri',
    'Malkajgiri',
    'Begumpet',
  ],
  priceRange: '₹₹',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '08:00',
    closes: '21:00',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
