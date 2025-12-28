import { Zap, Trophy, Gauge, Menu } from "lucide-react";
import { useState } from "react";

const navItems = [
  { icon: Zap, label: "Speed" },
  { icon: Trophy, label: "Legacy" },
  { icon: Gauge, label: "Stats" },
];

const RacingNavbar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
              <span className="font-racing text-primary-foreground text-xl">95</span>
            </div>
            <div className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-accent" />
          </div>
          <div className="hidden sm:block">
            <span className="font-racing text-xl text-foreground tracking-wider">Lightning</span>
            <span className="font-racing text-xl text-primary ml-1 tracking-wider">McQueen</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1 bg-secondary/50 backdrop-blur-sm rounded-sm p-1 border border-border/50">
          {navItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => setActiveIndex(index)}
              className={`
                flex items-center gap-2 px-5 py-2.5 rounded-sm transition-all duration-200 font-racing tracking-wide
                ${activeIndex === index 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }
              `}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4">
          <button className="hidden sm:flex btn-racing px-6 py-2.5 rounded-sm">
            Ka-Chow!
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-card border border-border rounded-sm p-2 animate-fade-in">
          {navItems.map((item, index) => (
            <button
              key={item.label}
              onClick={() => {
                setActiveIndex(index);
                setIsOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-200 font-racing tracking-wide
                ${activeIndex === index 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
          <button className="w-full btn-racing px-4 py-3 rounded-sm mt-2">
            Ka-Chow!
          </button>
        </div>
      )}
    </nav>
  );
};

export default RacingNavbar;
