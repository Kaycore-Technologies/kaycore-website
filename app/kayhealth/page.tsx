import KayHealthContent from './KayHealthContent';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'KayHealth | The front desk for small clinics',
  description:
    "KayHealth helps a clinic's receptionist book appointments, find patients and run the queue, in Hindi and English. Now onboarding founding clinics in Lucknow.",
  path: '/kayhealth',
  image: '/assets/og-kayhealth.jpg',
  imageAlt: 'KayHealth by Kaycore Technologies',
});

export default function KayHealthPage() {
  return <KayHealthContent />;
}
