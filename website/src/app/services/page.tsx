import type { Metadata } from 'next';
import ServicesView from '@/components/ServicesView';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Data Ownership Scorecard, discovery, architecture, cybersecurity and compliance, and ongoing fractional CTO, vCISO, and managed security from NextMunday.',
};

export default function ServicesPage() {
  return <ServicesView />;
}
