import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Features } from "@/components/Features";
import { CTABand } from "@/components/CTABand";
import { Vision } from "@/components/Vision";
import { Owners } from "@/components/Owners";
import { Roadmap } from "@/components/Roadmap";
import { FAQ } from "@/components/FAQ";
import { Waitlist } from "@/components/Waitlist";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

export default function Home() {
  return (
    <main className="relative">
      <JsonLd />
      <Navbar />
      <Hero />
      <Journey />
      <Features />

      {/* CTA #2 — after the feature showcase */}
      <CTABand
        title="Ready to skip the phone calls?"
        subtitle="Join the waitlist and be first on the pitch when we launch in Sylhet."
        secondaryLabel="Read Our Story"
        secondaryHref="#vision"
      />

      <Vision />
      <Owners />

      {/* CTA #3 — after the venue owner section */}
      <CTABand
        title="Own a venue? Let's fill your calendar."
        subtitle="Founding partner venues get priority onboarding, zero setup costs, and a direct say in the solution."
        primaryLabel="Apply as a Founding Partner"
        secondaryLabel="See the Roadmap"
        secondaryHref="#roadmap"
      />

      <Roadmap />
      <FAQ />
      <Waitlist />
      <Footer />
    </main>
  );
}
