const nriServices = [
  { 
    icon: '🏠', 
    title: 'Property Sales & Tax Planning', 
    desc: 'Sell your India property with maximum returns', 
    features: ['Capital gains optimization (LTCG/STCG)', 'Section 54/54EC reinvestment', 'TDS certificates (lower deduction)', 'Full documentation support'], 
    stat: '₹12Cr+ saved' 
  },
  { 
    icon: '📊', 
    title: 'NRI Tax Planning & Filing', 
    desc: 'Never pay more than you legally owe', 
    features: ['DTAA benefit optimization', 'Residential status planning', 'Foreign income reporting', 'Tax credit coordination'], 
    stat: '₹5Cr saved in FY24' 
  },
  { 
    icon: '🏢', 
    title: 'India Business Setup', 
    desc: 'Start your India venture seamlessly', 
    features: ['Company/LLP/Branch office setup', 'FEMA & RBI compliance', 'FDI documentation', '30-day incorporation guarantee'], 
    stat: '40+ companies setup' 
  },
  { 
    icon: '💹', 
    title: 'Investment Consulting', 
    desc: 'Grow your India portfolio wisely', 
    features: ['Real estate advisory', 'Mutual funds & PMS guidance', 'Stock market (PIS) setup', 'Tax-efficient structuring'], 
    stat: '₹40Cr+ advised' 
  },
];

const NRIServices = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Comprehensive NRI Services</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {nriServices.map((service, i) => (
            <div 
              key={i} 
              className="bg-secondary/80 border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground text-sm">{service.desc}</p>
                  </div>
                </div>
              </div>
              
              <ul className="space-y-2 mb-4">
                {service.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <span className="text-accent">✓</span>
                    <span className="text-foreground/80">{f}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-4 border-t border-border">
                <span className="text-accent font-semibold">{service.stat}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NRIServices;
