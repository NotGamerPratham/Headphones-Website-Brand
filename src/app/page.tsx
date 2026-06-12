import { Hero } from "@/components/hero/Hero";
import { ProductShowcase } from "@/components/product/ProductShowcase";
import { ExplodedView } from "@/components/product/ExplodedView";
import { SpecsSection } from "@/components/product/SpecsSection";
import { SoundExperience } from "@/components/audio/SoundExperience";
import { ColorConfigurator } from "@/components/product/ColorConfigurator";
import { ProductGallery } from "@/components/product/ProductGallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { ComparisonSection } from "@/components/product/ComparisonSection";
import { FAQ } from "@/components/sections/FAQ";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black overflow-hidden">
      <ErrorBoundary><Hero /></ErrorBoundary>
      <ErrorBoundary><ProductShowcase /></ErrorBoundary>
      <ErrorBoundary><ExplodedView /></ErrorBoundary>
      <ErrorBoundary><SpecsSection /></ErrorBoundary>
      <ErrorBoundary><SoundExperience /></ErrorBoundary>
      <ErrorBoundary><ColorConfigurator /></ErrorBoundary>
      <ErrorBoundary><ProductGallery /></ErrorBoundary>
      <ErrorBoundary><Testimonials /></ErrorBoundary>
      <ErrorBoundary><ComparisonSection /></ErrorBoundary>
      <ErrorBoundary><FAQ /></ErrorBoundary>
    </main>
  );
}
