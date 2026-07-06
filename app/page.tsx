import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutFounder from "@/components/AboutFounder";
import PartThreeSections from "@/components/PartThreeSections";
import LoanServices from "@/components/LoanServices";
import LoanProcess from "@/components/LoanProcess";
import FinanceTools from "@/components/FinanceTools";
import CibilTestimonials from "@/components/CibilTestimonials";
import FaqContact from "@/components/FaqContact";
import FooterFloatingActions from "@/components/FooterFloatingActions";

export default function Home() {
  return (
    <main id="top">
      <Header />
      <Hero />
      <AboutFounder />
      <PartThreeSections />
      <LoanServices />
      <LoanProcess />
      <FinanceTools />
      <CibilTestimonials />
      <FaqContact />
      <FooterFloatingActions />
    </main>
  );
}
