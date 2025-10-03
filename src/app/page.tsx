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

const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false, loading: () => <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">Loading reviews…</div> });

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="pt-6 md:pt-10" id="top">
        <ScrollReveal><Hero /></ScrollReveal>
      </section>
      <ScrollReveal delay={100}><Features /></ScrollReveal>
      <ScrollReveal delay={150}><HowItWorks /></ScrollReveal>
      <ScrollReveal delay={200}><Pricing /></ScrollReveal>
      <ScrollReveal delay={250}><Testimonials /></ScrollReveal>
      <ScrollReveal delay={200}><FAQ /></ScrollReveal>
      <ScrollReveal delay={150}><Countdown /></ScrollReveal>
      <ScrollReveal delay={100}><Newsletter /></ScrollReveal>
      <ScrollReveal delay={80}><ContactForm /></ScrollReveal>
      <ScrollReveal delay={60}><BlogTips /></ScrollReveal>
    </main>
  );
}
