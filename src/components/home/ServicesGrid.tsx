interface ServicesGridProps {
  onNRIClick: () => void;
}

const servicesOffered = [
  { 
    category: 'Income Tax Planning', 
    items: ['Optimize deductions', 'Minimize liability', 'Old vs New regime analysis', 'Advance tax planning'] 
  },
  { 
    category: 'GST & Compliance', 
    items: ['Registrations', 'Return filing', 'Input credit optimization', 'Audit support', 'Export related refunds'] 
  },
  { 
    category: 'Audit & Assurance', 
    items: ['Statutory audits', 'Internal audits', 'Due diligence', 'Internal control systems', 'SOPs'] 
  },
  { 
    category: 'Business Advisory', 
    items: ['Turn Key projects', 'Tax structuring', 'M&A support', 'Business planning'] 
  },
  { 
    category: 'Compliances & Registrations', 
    items: ['ROC filings', 'Various registrations', 'Import/Export compliances', 'FEMA compliances'] 
  },
  { 
    category: 'NRI Services', 
    items: ['Property related tax compliances', 'DTAA benefits', 'Investment opportunities', 'TDS and other compliances'] 
  },
];

const ServicesGrid = ({ onNRIClick }: ServicesGridProps) => {
  return (
    <section className="py-16 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Services</h2>
          <p className="text-muted-foreground">
            Compliances, ROC filings, registrations, import/export compliances, and turn key projects
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesOffered.map((service, i) => {
            const isNRI = service.category === 'NRI Services';
            return (
              <div 
                key={i} 
                className={`bg-secondary/80 border rounded-2xl p-6 transition-all hover:scale-105 ${
                  isNRI 
                    ? 'border-accent/50 bg-accent/5 cursor-pointer' 
                    : 'border-border hover:border-border/80'
                }`}
                onClick={() => isNRI && onNRIClick()}
              >
                <h3 className="text-xl font-semibold mb-4 text-foreground">{service.category}</h3>
                <ul className="space-y-2">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm">
                      <span className={isNRI ? 'text-accent' : 'text-primary'}>•</span>
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                {isNRI && (
                  <div className="mt-4 text-accent text-sm">→ Explore NRI Portal</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
