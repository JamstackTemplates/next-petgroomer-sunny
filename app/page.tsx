import type { Metadata } from 'next';
import { Hero } from '../components/hero';
import {
  FindUsBand,
  PackageRailBand,
  PuppyTeaserBand,
  SizeChartBand,
  StepsBand,
} from '../components/home-sections';
import { headline, introduction } from '../content/business';
import { absoluteUrl } from '../lib/paths';
import { site } from '../lib/site';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata: Metadata = {
  title: { absolute: site.name },
  description: site.description,
  alternates: { canonical: absoluteUrl('/') },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }}
      />

      <Hero>
        <Hero.Heading>{headline}</Hero.Heading>
        <Hero.Introduction>{introduction}</Hero.Introduction>
        <Hero.Actions>
          <Hero.PrimaryAction>Send an appointment enquiry</Hero.PrimaryAction>
          <Hero.SecondaryAction>See prices by size</Hero.SecondaryAction>
        </Hero.Actions>
      </Hero>

      <SizeChartBand
        heading="Find your dog's size"
        intro="Every coat is priced by weight tier so you know what to expect before you step onto the porch. Choose a mark to jump straight to that column."
      />

      <PackageRailBand
        heading="Three ways to get clean"
        intro="Three straightforward packages, one groomer per table, and hand-finished coats for every dog from tiny terriers to giant double coats."
      />

      <PuppyTeaserBand
        heading="New to the tub?"
        body="Short, unhurried puppy introductions let young dogs meet the warm water, quiet dryer and clippers at their own pace before their first full haircut."
        action="Explore puppy intros"
      />

      <StepsBand heading="How a groom goes">
        <StepsBand.Item number="1" title="Enquire">
          Tell us your dog&apos;s breed, rough weight and preferred days. We&apos;ll email back with a time that fits.
        </StepsBand.Item>
        <StepsBand.Item number="2" title="Drop off">
          Pop onto the sunny porch, introduce your dog to their groomer and talk through any coat notes.
        </StepsBand.Item>
        <StepsBand.Item number="3" title="Splash and style">
          Warm oatmeal bath, calm blow-dry, brush-out and clip or scissor trim — one table per dog, never rushed.
        </StepsBand.Item>
        <StepsBand.Item number="4" title="Pick up">
          We&apos;ll message when they&apos;re dry, fluffy and ready to trot home with a fresh bandana.
        </StepsBand.Item>
      </StepsBand>

      <FindUsBand
        heading="Find us"
        locationNote="We're a few blocks east of Balboa Park, with street parking on Juniper."
      />
    </>
  );
}
