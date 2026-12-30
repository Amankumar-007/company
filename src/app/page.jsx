import HomeClient from './HomeClient';
import { reelSamples } from '@/data/reel-samples';
import { getReels } from '@/lib/reels';
import { organizationSchema, websiteSchema } from '@/lib/siteSchema';

const BASE_URL = 'https://www.twofloww.in';

// ── LocalBusiness / ProfessionalService JSON-LD ───────────────────────────
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Twofloww',
  alternateName: 'Twofloww Digital Agency',
  image: `${BASE_URL}/send.png`,
  '@id': BASE_URL,
  url: BASE_URL,
  description:
    'Twofloww is a leading web agency and web development company in Delhi NCR (Noida, Delhi, Gurugram) specializing in website development, mobile app development, food delivery apps, on-demand apps, SEO, and digital marketing.',
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Noida',
    addressRegion: 'Uttar Pradesh',
    postalCode: '201301',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 28.5355,
    longitude: 77.391,
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
  sameAs: [
    'https://www.linkedin.com/company/twofloww',
    'https://twitter.com/twofloww',
    'https://www.instagram.com/twofloww',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Development & Digital Marketing Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Development Delhi NCR' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Mobile App Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Food Delivery App Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'On-Demand App Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO Services Delhi NCR' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Digital Marketing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'UI/UX Design' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'E-commerce Development' } },
    ],
  },
  areaServed: [
    { '@type': 'City', name: 'Noida' },
    { '@type': 'Place', name: 'Delhi NCR' },
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'Gurgaon' },
    { '@type': 'City', name: 'Faridabad' },
    { '@type': 'City', name: 'Ghaziabad' },
    { '@type': 'City', name: 'Greater Noida' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Bangalore' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'City', name: 'Pune' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
  ],
};

export const metadata = {
  title: {
    absolute: 'Twofloww – Web Development Company & Web Agency in Delhi NCR',
  },
  description:
    'Web development company in Noida, Delhi NCR. Twofloww builds websites, mobile apps and online stores, and runs SEO and digital marketing. Free consultation.',
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'Twofloww',
    title:
      'Twofloww – Web Development Company & Web Agency in Delhi NCR',
    description:
      'Twofloww: top web agency & web development company in Delhi NCR (Noida, Delhi, Gurugram). Website development, mobile apps, food delivery & on-demand apps, SEO & digital marketing. 50+ projects. Free consultation.',
    images: [
      {
        url: `${BASE_URL}/send.png`,
        secureUrl: `${BASE_URL}/send.png`,
        width: 1100,
        height: 576,
        type: 'image/png',
        alt: 'Twofloww – Web Development Company & Web Agency in Delhi NCR',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Twofloww – Web Development Company & Web Agency in Delhi NCR',
    description:
      'Twofloww: top web agency & web development company in Delhi NCR (Noida, Delhi, Gurugram). Website development, mobile apps, food delivery & on-demand apps, SEO & digital marketing. 50+ projects. Free consultation.',
    images: [`${BASE_URL}/send.png`],
    creator: '@twofloww',
    site: '@twofloww',
  },
};

export default async function Home() {
  const reels = await getReels(4);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema, localBusinessSchema]) }}
      />
      <HomeClient reels={reels.length ? reels : reelSamples} />
    </>
  );
}
