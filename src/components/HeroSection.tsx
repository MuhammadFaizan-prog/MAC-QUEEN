import { ChevronDown, Gauge, Timer, Zap, Trophy } from 'lucide-react';

const HeroSection = () => {
  return (
    <section 
      id="hero-section"
      className="relative h-screen w-full bg-racing-gradient overflow-hidden"
    >
      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* LEFT SIDE - Stats & Racing Info */}
      <div className="absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-8">
        {/* Racing number badge */}
        <div className="flex flex-col items-start">
          <span className="text-xs font-racing tracking-[0.3em] text-muted-foreground uppercase">Race No.</span>
          <span className="text-7xl lg:text-8xl font-racing font-bold text-gradient-racing leading-none">95</span>
        </div>
        
        {/* Vertical stats */}
        <div className="flex flex-col gap-6 border-l border-border/30 pl-4">
          <div className="flex items-center gap-3 group">
            <Gauge className="w-5 h-5 text-primary" />
            <div>
              <p className="text-2xl font-racing font-semibold text-foreground">320</p>
              <p className="text-xs text-muted-foreground tracking-wider">KM/H TOP</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Timer className="w-5 h-5 text-accent" />
            <div>
              <p className="text-2xl font-racing font-semibold text-foreground">2.9s</p>
              <p className="text-xs text-muted-foreground tracking-wider">0-100 KM/H</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-5 h-5 text-primary" />
            <div>
              <p className="text-2xl font-racing font-semibold text-foreground">750</p>
              <p className="text-xs text-muted-foreground tracking-wider">HORSEPOWER</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE - Brand text & decorative elements */}
      <div className="absolute right-8 lg:right-16 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-6">
        {/* Vertical brand text */}
        <div className="flex flex-col items-end">
          <span className="font-racing text-5xl lg:text-6xl font-bold tracking-tight text-foreground/90">SPEED</span>
          <span className="font-racing text-5xl lg:text-6xl font-bold tracking-tight text-gradient-racing">DEMON</span>
        </div>
        
        {/* Tagline */}
        <p className="text-sm text-muted-foreground text-right max-w-[180px] leading-relaxed">
          Precision engineering meets<br />raw power on the track.
        </p>

        {/* Trophy/Achievement indicator */}
        <div className="flex items-center gap-3 mt-4 px-4 py-2 border border-border/30 rounded-sm bg-background/5 backdrop-blur-sm">
          <Trophy className="w-5 h-5 text-accent" />
          <div className="text-right">
            <p className="text-lg font-racing font-semibold text-foreground">12x</p>
            <p className="text-xs text-muted-foreground tracking-wider">CHAMPION</p>
          </div>
        </div>

        {/* Decorative lines */}
        <div className="flex flex-col gap-2 mt-4">
          <div className="w-24 h-[2px] bg-gradient-to-l from-primary to-transparent" />
          <div className="w-16 h-[2px] bg-gradient-to-l from-accent to-transparent" />
          <div className="w-8 h-[2px] bg-gradient-to-l from-primary/50 to-transparent" />
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <span className="font-racing text-sm text-muted-foreground tracking-widest">Scroll to Explore</span>
        <div className="w-8 h-12 rounded-sm border border-border flex justify-center pt-2">
          <ChevronDown className="w-4 h-4 text-primary animate-bounce" />
        </div>
      </div>

      {/* Speed lines decoration */}
      <div className="absolute top-1/3 left-0 right-0 h-px overflow-hidden">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-speed-line" />
      </div>
      <div className="absolute top-2/3 left-0 right-0 h-px overflow-hidden" style={{ animationDelay: '1s' }}>
        <div className="w-full h-full bg-gradient-to-r from-transparent via-accent/20 to-transparent animate-speed-line" />
      </div>

      {/* Corner accents */}
      <div className="absolute top-20 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/20" />
      <div className="absolute top-20 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/20" />
      <div className="absolute bottom-20 left-8 w-16 h-16 border-l-2 border-b-2 border-accent/20" />
      <div className="absolute bottom-20 right-8 w-16 h-16 border-r-2 border-b-2 border-accent/20" />
    </section>
  );
};

export default HeroSection;
