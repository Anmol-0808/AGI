import {
  Calculator,
  BarChart3,
  Shield,
  Building2,
  Users,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: Calculator,
    title: "Tax Planning & Compliance",
    description:
      "Strategic tax optimization that maximizes your wealth while ensuring full compliance with all regulations.",
  },
  {
    icon: BarChart3,
    title: "Business Advisory",
    description:
      "Data-driven insights and strategic counsel to accelerate your business growth and profitability.",
  },
  {
    icon: Shield,
    title: "Audit & Assurance",
    description:
      "Comprehensive audit services that provide stakeholders with confidence in your financial integrity.",
  },
  {
    icon: Building2,
    title: "Corporate Finance",
    description:
      "Expert guidance on mergers, acquisitions, and capital structuring to achieve your strategic objectives.",
  },
  {
    icon: Users,
    title: "Wealth Management",
    description:
      "Personalized strategies to preserve and grow your wealth across generations.",
  },
  {
    icon: FileText,
    title: "Accounting Services",
    description:
      "Precise bookkeeping and financial reporting that gives you real-time visibility into your finances.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-cream-dark">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
            Expertise That Delivers Results
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Comprehensive financial services tailored to your unique needs,
            delivered with precision and care.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-background p-8 md:p-10 rounded-lg shadow-soft hover:shadow-card transition-all duration-500 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-secondary mb-6 group-hover:bg-accent/10 transition-colors duration-300">
                <service.icon className="w-6 h-6 text-accent" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl font-semibold mb-3 group-hover:text-accent transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>

              {/* Subtle link */}
              <div className="mt-6 pt-6 border-t border-border">
                <a
                  href="#contact"
                  className="text-sm font-medium text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-2"
                >
                  Learn more
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
