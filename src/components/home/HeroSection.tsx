import { useState, useEffect } from "react";
import AGILogo from "../AGILogo";

const HeroSection = () => {
  const [counters, setCounters] = useState({ clients: 0, nriClients: 0 });

  useEffect(() => {
    const targets = { clients: 500, nriClients: 100 };
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const easeOut = 1 - Math.pow(1 - step / 60, 3);
      setCounters({
        clients: Math.floor(targets.clients * easeOut),
        nriClients: Math.floor(targets.nriClients * easeOut),
      });
      if (step >= 60) clearInterval(timer);
    }, 33);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* ICAI Badge */}
        <div className="flex justify-center mb-8 animate-fade-in">
          <div className="flex items-center gap-3 px-6 py-3 bg-secondary/80 border border-border rounded-full">
            <AGILogo size={36} />
            <div className="text-left">
              <div className="text-xs text-muted-foreground">Member Firm</div>
              <div className="text-sm font-medium text-foreground">Institute of Chartered Accountants of India</div>
            </div>
          </div>
        </div>
        
        {/* Hero text */}
        <div className="text-center mb-12 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Smart Tax Planning for{' '}
            <span className="text-gradient-emerald">Everyone</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether you're in India or abroad, we help you legally minimize taxes and maximize wealth.
            <span className="text-primary font-medium"> Our clients save an average of ₹5.4L more per year.</span>
          </p>
        </div>
        
        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-secondary/80 border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-colors">
            <div className="text-3xl md:text-4xl font-bold text-primary">100%</div>
            <div className="text-muted-foreground text-sm mt-1">On-time Filing</div>
          </div>
          <div className="bg-secondary/80 border border-border rounded-2xl p-6 text-center hover:border-cyan/30 transition-colors">
            <div className="text-3xl md:text-4xl font-bold text-cyan">Zero</div>
            <div className="text-muted-foreground text-sm mt-1">Penalties</div>
          </div>
          <div className="bg-secondary/80 border border-border rounded-2xl p-6 text-center hover:border-purple-500/30 transition-colors">
            <div className="text-3xl md:text-4xl font-bold text-purple-400">{counters.clients}+</div>
            <div className="text-muted-foreground text-sm mt-1">Happy Clients</div>
          </div>
          <div className="bg-secondary/80 border border-border rounded-2xl p-6 text-center hover:border-accent/30 transition-colors">
            <div className="text-3xl md:text-4xl font-bold text-accent">{counters.nriClients}+</div>
            <div className="text-muted-foreground text-sm mt-1">NRI Clients</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
