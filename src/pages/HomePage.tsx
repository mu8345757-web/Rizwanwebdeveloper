import {CTASection} from '../components/CTASection';
import {Hero} from '../components/Hero';
import {Testimonials} from '../components/Testimonials';
import {WhyChooseMe} from '../components/WhyChooseMe';

export function HomePage({onOpenQuoteModal}: {onOpenQuoteModal: () => void}) {
  return (
    <>
      <Hero onOpenQuoteModal={onOpenQuoteModal} />
      <WhyChooseMe />
      <Testimonials />
      <CTASection onOpenQuoteModal={onOpenQuoteModal} />
    </>
  );
}
