import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import SkillsTicker from "@/components/home/SkillsTicker";
import Experience from "@/components/home/Experience";
import Portfolio from "@/components/home/Portfolio";
import Footer from "@/components/home/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <SkillsTicker />
        <Experience />
        <Portfolio />
        <Footer />
      </main>
    </>
  );
}
