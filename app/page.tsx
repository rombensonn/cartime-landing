import { Contacts } from "@/components/Contacts";
import { DiagnosticsBlock } from "@/components/DiagnosticsBlock";
import { EmergencyBlock } from "@/components/EmergencyBlock";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LeadForm } from "@/components/LeadForm";
import { PrePurchaseCheck } from "@/components/PrePurchaseCheck";
import { Pricing } from "@/components/Pricing";
import { Process } from "@/components/Process";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { TireService } from "@/components/TireService";
import { TrustBlock } from "@/components/TrustBlock";
import { getJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main" className="safe-bottom">
        <Hero />
        <TrustBlock />
        <Services />
        <Pricing />
        <Process />
        <EmergencyBlock />
        <PrePurchaseCheck />
        <TireService />
        <Reviews />
        <DiagnosticsBlock />
        <LeadForm />
        <Contacts />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
