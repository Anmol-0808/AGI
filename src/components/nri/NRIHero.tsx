import { useState, useEffect } from "react";

const NRIHero = () => {
  const [nriCount, setNriCount] = useState(0);

  useEffect(() => {
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const easeOut = 1 - Math.pow(1 - step / 60, 3);
      setNriCount(Math.floor(100 * easeOut));
      if (step >= 60) clearInterval(timer);
    }, 33);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-orange/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent text-sm mb-6">
            <span>🌍</span> Trusted by NRIs Worldwide
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            NRI Tax &{' '}
            <span className="text-gradient-amber">Investment Hub</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your complete India financial partner. Property sales, tax planning, business setup, and investments — managed by experts who understand both worlds.
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-12">
          <div className="bg-gradient-to-br from-accent/10 to-orange/10 border border-accent/20 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-accent">{nriCount}+</div>
            <div className="text-muted-foreground text-sm">NRI Clients</div>
          </div>
          <div className="bg-gradient-to-br from-accent/10 to-orange/10 border border-accent/20 rounded-2xl p-6 text-center">
            <div className="text-3xl font-bold text-orange">25+</div>
            <div className="text-muted-foreground text-sm">DTAA Countries</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NRIHero;
