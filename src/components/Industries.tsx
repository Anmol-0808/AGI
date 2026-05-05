import { 
  GraduationCap, 
  Heart, 
  Monitor, 
  UtensilsCrossed, 
  Factory, 
  ShoppingBag, 
  Building2, 
  Briefcase, 
  Film, 
  Gem 
} from "lucide-react";

const industries = [
  { icon: GraduationCap, name: "Education" },
  { icon: Heart, name: "Healthcare" },
  { icon: Monitor, name: "IT" },
  { icon: UtensilsCrossed, name: "Hospitality" },
  { icon: Factory, name: "Manufacturing" },
  { icon: ShoppingBag, name: "Retail" },
  { icon: Building2, name: "Real Estate" },
  { icon: Briefcase, name: "Professionals" },
  { icon: Film, name: "Entertainment" },
  { icon: Gem, name: "Fashion & Jewellery" },
];

const Industries = () => {
  return (
    <section className="py-12 bg-cream-light">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="text-sm font-medium text-gold uppercase tracking-wider">A Business Sage</span>
            <span className="text-gold text-lg">"</span>
            <span className="text-sm font-medium text-gold uppercase tracking-wider">At Every Stage</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-heading font-semibold text-charcoal">
            Industries We Cater To
          </h3>
        </div>

        {/* Industries Grid */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mx-auto">
          {industries.map((industry, index) => (
            <div
              key={industry.name}
              className="group flex flex-col items-center justify-center p-3 md:p-4 bg-white rounded-lg border border-cream-dark/30 hover:border-gold/50 hover:shadow-elegant transition-all duration-300 cursor-default animate-fade-in-up min-w-[80px] md:min-w-[100px]"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <industry.icon 
                className="w-6 h-6 md:w-7 md:h-7 text-charcoal-light group-hover:text-gold transition-colors duration-300 mb-1.5" 
                strokeWidth={1.5}
              />
              <span className="text-xs md:text-sm text-charcoal font-medium text-center leading-tight">
                {industry.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
