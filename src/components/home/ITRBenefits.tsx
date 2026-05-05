const itrBenefits = [
  { 
    icon: '🏠', 
    title: 'Home Loans', 
    desc: 'Banks require ITR for loan approval. Higher income shown = higher loan eligibility' 
  },
  { 
    icon: '✈️', 
    title: 'Visa Approvals', 
    desc: 'First world countries (US, UK, Schengen, Canada) require ITR as income proof' 
  },
  { 
    icon: '🛡️', 
    title: 'Term Life Insurance', 
    desc: 'Better deals and higher coverage with documented income history' 
  },
  { 
    icon: '💰', 
    title: 'Future Wealth', 
    desc: 'Strong financial foundation for entrepreneurship and investment opportunities' 
  },
];

const ITRBenefits = () => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Why Filing <span className="text-primary">ITR</span> is Important
          </h2>
          <p className="text-muted-foreground">Beyond tax compliance, your ITR opens doors to opportunities</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {itrBenefits.map((benefit, i) => (
            <div 
              key={i} 
              className="bg-secondary/80 border border-border rounded-xl p-6 hover:border-primary/30 transition-all hover:scale-105"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ITRBenefits;
