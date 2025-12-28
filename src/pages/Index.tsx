import RacingNavbar from "@/components/RacingNavbar";
import HeroSection from "@/components/HeroSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import ScrollingCar from "@/components/ScrollingCar";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { ArrowRight } from "lucide-react";

const Index = () => {
  useSmoothScroll();

  return (
    <main className="bg-racing-gradient relative">
      <RacingNavbar />
      
      {/* Single car that animates on scroll */}
      <ScrollingCar />
      
      {/* Hero Section - Visual trigger only */}
      <HeroSection />

      {/* Showcase Section - Content */}
      <section id="showcase-section">
        <ShowcaseSection />
      </section>

      {/* CTA Section */}
      <section className="min-h-screen flex items-center justify-center px-8 relative z-20 bg-racing-gradient">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/10 to-transparent" />
        </div>
        
        <div className="max-w-4xl text-center relative">
          <span className="font-racing text-primary text-lg tracking-widest mb-4 block">Ready to Race?</span>
          <h2 className="font-racing text-5xl lg:text-7xl text-foreground mb-6 tracking-wide">
            Experience the
            <span className="text-gradient-racing block mt-2">Legend</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands who have already discovered the thrill of pure racing spirit.
          </p>
          <button className="btn-racing px-10 py-4 rounded-sm text-lg inline-flex items-center gap-3 group">
            Start Your Journey
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Footer accent line */}
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />
    </main>
  );
};

export default Index;
