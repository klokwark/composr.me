import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { Hero } from "@/components/landing/hero";
import { Waitlist } from "@/components/landing/waitlist";
import { Workflow } from "@/components/landing/workflow";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <Features />
      <Workflow />
      <Faq />
      <Waitlist />
    </main>
  );
}
