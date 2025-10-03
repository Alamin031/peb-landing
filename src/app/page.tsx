import dynamic from "next/dynamic";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import Countdown from "@/components/Countdown";
import Newsletter from "@/components/Newsletter";
import ContactForm from "@/components/ContactForm";
import BlogTips from "@/components/BlogTips";
import ScrollReveal from "./(components)/ui/ScrollReveal";
import Partners from "@/components/Partners";
import Stats from "@/components/Stats";
import Comparison from "@/components/Comparison";
import FinalCTA from "@/components/FinalCTA";

const Testimonials = dynamic(() => import("@/components/Testimonials"), { loading: () => <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">Loading reviews…</div> });

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="pt-6 md:pt-10" id="top">
        <ScrollReveal><Hero /></ScrollReveal>
      </section>
      <ScrollReveal delay={80}><Partners /></ScrollReveal>
      <ScrollReveal delay={100}><Features /></ScrollReveal>
      <ScrollReveal delay={120}><Stats /></ScrollReveal>
      <ScrollReveal delay={150}><HowItWorks /></ScrollReveal>
      <ScrollReveal delay={180}><Pricing /></ScrollReveal>
      <ScrollReveal delay={220}><Testimonials /></ScrollReveal>
      <ScrollReveal delay={200}><Comparison /></ScrollReveal>
      <ScrollReveal delay={220}><FAQ /></ScrollReveal>
      <ScrollReveal delay={200}><Countdown /></ScrollReveal>
      <ScrollReveal delay={160}><Newsletter /></ScrollReveal>
      <ScrollReveal delay={140}><ContactForm /></ScrollReveal>
      <ScrollReveal delay={120}><BlogTips /></ScrollReveal>
      <ScrollReveal delay={100}><FinalCTA /></ScrollReveal>
    </main>
  );
}
