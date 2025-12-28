import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Trophy, Timer, Flame } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const storyContent = [
  {
    icon: Zap,
    number: "95",
    title: "Pure Speed",
    description: "Born to race. Built for victory. Every line, every curve engineered for one thing — crossing the finish line first.",
  },
  {
    icon: Flame,
    number: "200+",
    title: "Raw Power",
    description: "Unmatched acceleration meets precision handling. Feel the thunder of a true racing machine.",
  },
  {
    icon: Trophy,
    number: "7x",
    title: "Champion Legacy",
    description: "Piston Cup legend. From Radiator Springs to the world stage, a legacy built on passion and perseverance.",
  },
  {
    icon: Timer,
    number: "0.1s",
    title: "Split-Second Glory",
    description: "In racing, milliseconds matter. Every decision, every move counts. Speed is life.",
  },
];

const ShowcaseSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      const cards = content.querySelectorAll('.story-card');
      
      cards.forEach((card) => {
        gsap.fromTo(card, 
          { opacity: 0, x: 80 },
          { 
            opacity: 1, 
            x: 0,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              scrub: 1,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full"
    >
      <div className="flex min-h-screen">
        <div className="w-1/2 hidden lg:block" />
        <div 
          ref={contentRef}
          className="w-full lg:w-1/2 flex flex-col justify-center px-6 lg:px-12 py-24"
        >
          <div className="space-y-8">
            {storyContent.map((item, index) => (
              <div 
                key={index} 
                className="story-card card-racing rounded-sm p-6 lg:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-sm flex items-center justify-center border border-primary/20">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="font-racing text-4xl lg:text-5xl text-gradient-racing">
                        {item.number}
                      </span>
                    </div>
                    <h3 className="font-racing text-2xl lg:text-3xl text-foreground mb-3 tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
