import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProjects from "@/components/FeaturedProjects";
import ProjectTimeline from "@/components/ProjectTimeline";
import Footer from "@/components/Footer";
import Writing from "@/components/Writing";
import Highlights from "@/components/Highlights";
import SkillsSection from "@/components/SkillsSection";
import Education from "@/components/Education";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#07080b] text-zinc-100">
      <div className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0d]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_90%_16%,rgba(168,85,247,0.08),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.025),transparent_26%)]" />
        <div className="relative">
          <Navbar />
          <Hero />
          <Writing />
          <FeaturedProjects />
          <ProjectTimeline />
          <Education />
          <Highlights />
          <SkillsSection />
          <Footer />
        </div>
      </div>
    </main>
  );
}
