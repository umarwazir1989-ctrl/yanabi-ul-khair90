import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Courses from "@/components/home/Courses";
import Teachers from "@/components/home/Teachers";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import Contact from "@/components/home/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />

      <Hero />

      <About />

      <Courses />

      <Teachers />

      <Stats />

      <Testimonials />

      <FAQ />

      <Contact />

      <Footer />
    </>
  );
}