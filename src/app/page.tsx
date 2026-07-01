import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { StudioIntro } from "@/components/site/studio-intro";
import { Philosophy } from "@/components/site/philosophy";
import { ProcessTimeline } from "@/components/site/process-timeline";
import { Projects } from "@/components/site/projects";
import { Quote } from "@/components/site/quote";
import { Services } from "@/components/site/services";
import { Booking } from "@/components/site/booking";
import { Gallery } from "@/components/site/gallery";
import { ContactForm } from "@/components/site/contact-form";
import { Footer } from "@/components/site/footer";
import { ScrollToTop } from "@/components/site/scroll-to-top";
import { ScrollProgress } from "@/components/site/scroll-progress";

export default function Home() {
  return (
    <main className="bg-background text-foreground min-h-screen flex flex-col">
      <ScrollProgress />
      <Header />
      <Hero />
      <StudioIntro />
      <Philosophy />
      <ProcessTimeline />
      <Projects />
      <Quote />
      <Services />
      <Booking />
      <Gallery />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
