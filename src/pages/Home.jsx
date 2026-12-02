import React from 'react';
import Hero from '../components/Hero';
import PainPoints from '../components/PainPoints';
import Myths from '../components/Myths';
import NextSteps from '../components/NextSteps';
import VideoCarousel from '../components/VideoCarousel';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Works from '../components/Works';
import RenovationTiming from '../components/RenovationTiming';
import FAQ from '../components/FAQ';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <VideoCarousel />
      <Team />
      <PainPoints />
      <Works limit={6} />
      <Testimonials />
      <Myths />
      <RenovationTiming />
      <NextSteps />
      <FAQ />
      <ContactForm />
    </>
  );
}
