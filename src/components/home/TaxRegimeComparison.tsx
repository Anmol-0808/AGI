const taxRegimeComparison = {
  old: { 
    name: 'Old Regime', 
    highlights: ['All deductions available', 'HRA, LTA, 80C, 80D etc.', 'Good for high deductions', 'Best if deductions > ₹3.75L'], 
    slabs: [
      { range: '0 - 2.5L', rate: 'Nil' }, 
      { range: '2.5L - 5L', rate: '5%' }, 
      { range: '5L - 10L', rate: '20%' }, 
      { range: 'Above 10L', rate: '30%' }
    ] 
  },
  new: { 
    name: 'New Regime (Default)', 
    highlights: ['No deductions (mostly)', 'Lower tax rates', 'Simple compliance', 'Best if deductions < ₹3.75L'], 
    slabs: [
      { range: '0 - 3L', rate: 'Nil' }, 
      { range: '3L - 7L', rate: '5%' }, 
      { range: '7L - 10L', rate: '10%' }, 
      { range: '10L - 12L', rate: '15%' }, 
      { range: '12L - 15L', rate: '20%' }, 
      { range: 'Above 15L', rate: '30%' }
    ] 
  }
};

const TaxRegimeComparison = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-primary">Old</span> vs <span className="text-cyan">New</span> Tax Regime
          </h2>
          <p className="text-muted-foreground">Which one is better for you? We help you decide.</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Old Regime */}
          <div className="bg-secondary/80 border border-primary/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-primary">{taxRegimeComparison.old.name}</h3>
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs">Deductions Allowed</span>
            </div>
            <div className="space-y-3 mb-6">
              {taxRegimeComparison.old.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-primary">✓</span>
                  <span className="text-foreground/80">{h}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4">
              <h4 className="text-sm text-muted-foreground mb-3">Tax Slabs</h4>
              <div className="space-y-2">
                {taxRegimeComparison.old.slabs.map((slab, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-foreground/80">{slab.range}</span>
                    <span className="text-primary font-medium">{slab.rate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* New Regime */}
          <div className="bg-secondary/80 border border-cyan/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-cyan">{taxRegimeComparison.new.name}</h3>
              <span className="px-3 py-1 bg-cyan/20 text-cyan rounded-full text-xs">Lower Rates</span>
            </div>
            <div className="space-y-3 mb-6">
              {taxRegimeComparison.new.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="text-cyan">✓</span>
                  <span className="text-foreground/80">{h}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-4">
              <h4 className="text-sm text-muted-foreground mb-3">Tax Slabs (FY 2024-25)</h4>
              <div className="space-y-2">
                {taxRegimeComparison.new.slabs.map((slab, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-foreground/80">{slab.range}</span>
                    <span className="text-cyan font-medium">{slab.rate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaxRegimeComparison;
