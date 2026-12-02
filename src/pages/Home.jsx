import React from 'react';
import Hero from '../components/Hero';
import PainPoints from '../components/PainPoints';
import Myths from '../components/Myths';
import NextSteps from '../components/NextSteps';
import VideoCarousel from '../components/VideoCarousel';
import Team from '../components/Team';
import Testimonials from '../components/Testimonials';
import Works from '../components/Works';
import StageFit from '../components/StageFit';
import PriceFactors from '../components/PriceFactors';
import Contract from '../components/Contract';
import KeyFacts from '../components/KeyFacts';
import QuizStart from '../components/QuizStart';
import FAQ from '../components/FAQ';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <>
      <Hero />
      <Contract />
      <QuizStart />
      <NextSteps />
      <VideoCarousel />
      <Team />
      <PainPoints />
      <Works limit={6} />
      <Testimonials />
      <Myths />
      <PriceFactors />
      <StageFit />
      <KeyFacts />
      <FAQ />
      <ContactForm />
    </>
  );
}
