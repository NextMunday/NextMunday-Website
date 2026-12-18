import Hero from '@/components/Hero';
import BelowFold from '@/components/BelowFold';
import Offerings from '@/components/Offerings';
import Features from '@/components/Features';
import Verticals from '@/components/Verticals';
import FAQ from '@/components/FAQ';
import CallToAction from '@/components/CallToAction';

export default function Home() {
  return (
    <>
      <Hero />
      <BelowFold />
      <Offerings />
      <Features />
      <Verticals />
      <FAQ />
      <CallToAction />
    </>
  );
}
