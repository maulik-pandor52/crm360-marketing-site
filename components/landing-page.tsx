import dynamic from "next/dynamic";
import { BenefitsSection } from "@/components/sections/benefits";
import { ContactSection } from "@/components/sections/contact";
import { FAQSection } from "@/components/sections/faq";
import { FeaturesSection } from "@/components/sections/features";
import { Footer } from "@/components/sections/footer";
import { HeroSection } from "@/components/sections/hero";
import { IntegrationsSection } from "@/components/sections/integrations";
import { Navbar } from "@/components/sections/navbar";
import { PricingSection } from "@/components/sections/pricing";
import { StatsSection } from "@/components/sections/stats";
import { TrustedBy } from "@/components/sections/trusted-by";
import { CursorSpotlight } from "@/components/ui/cursor-spotlight";
import { MotionProvider } from "@/components/ui/motion-provider";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const WorkflowTimeline = dynamic(
  () => import("@/components/sections/workflow-timeline").then((module) => module.WorkflowTimeline),
  { loading: () => <SectionLoading /> }
);
const DashboardPreview = dynamic(
  () => import("@/components/sections/dashboard-preview").then((module) => module.DashboardPreview),
  { loading: () => <SectionLoading /> }
);
const TestimonialsSection = dynamic(
  () => import("@/components/sections/testimonials").then((module) => module.TestimonialsSection),
  { loading: () => <SectionLoading /> }
);

export function LandingPage() {
  return (
    <MotionProvider>
      <ScrollProgress />
      <CursorSpotlight />
      <Navbar />
      <main>
        <HeroSection />
        <TrustedBy />
        <FeaturesSection />
        <IntegrationsSection />
        <WorkflowTimeline />
        <DashboardPreview />
        <BenefitsSection />
        <StatsSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </MotionProvider>
  );
}

function SectionLoading() {
  return (
    <section className="py-24 sm:py-28" aria-hidden="true">
      <div className="section-shell">
        <div className="h-48 animate-pulse rounded-lg border border-slate-200 bg-white/70 shadow-sm" />
      </div>
    </section>
  );
}
