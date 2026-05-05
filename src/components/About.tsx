import { Award, BookOpen, Users } from "lucide-react";

const credentials = [
  {
    icon: Award,
    title: "ICAEW Chartered",
    description: "Full membership of the Institute of Chartered Accountants",
  },
  {
    icon: BookOpen,
    title: "ACCA Qualified",
    description: "Association of Chartered Certified Accountants",
  },
  {
    icon: Users,
    title: "CIOT Member",
    description: "Chartered Institute of Taxation specialists",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/4 w-1/3 h-1/2 bg-gradient-to-l from-accent/5 to-transparent" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Content */}
          <div>
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
              About Us
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6 leading-tight">
              Trusted Advisors for
              <br />
              <span className="text-gradient-gold">Four Decades</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Founded in 1985, Sterling & Co has grown from a boutique
                practice into one of the region's most respected chartered
                accountancy firms. Our success is built on a simple philosophy:
                treat every client's finances as if they were our own.
              </p>
              <p>
                We combine deep technical expertise with a genuine commitment to
                understanding your goals. Whether you're a startup founder, an
                established business owner, or an individual seeking wealth
                preservation, we provide the strategic insight you need to
                thrive.
              </p>
            </div>

            {/* Credentials */}
            <div className="mt-10 pt-10 border-t border-border">
              <div className="grid sm:grid-cols-3 gap-6">
                {credentials.map((cred) => (
                  <div key={cred.title} className="text-center sm:text-left">
                    <cred.icon className="w-8 h-8 text-accent mb-3 mx-auto sm:mx-0" />
                    <h4 className="font-semibold text-sm mb-1">{cred.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {cred.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="aspect-[4/5] bg-charcoal rounded-lg overflow-hidden shadow-elevated">
              {/* Overlay content */}
              <div className="absolute inset-0 bg-gradient-dark flex flex-col justify-end p-8 md:p-12">
                <blockquote className="relative">
                  <div className="text-6xl text-accent/20 font-serif absolute -top-8 -left-2">
                    "
                  </div>
                  <p className="font-serif text-xl md:text-2xl text-primary-foreground leading-relaxed mb-6 relative z-10">
                    Excellence is not a destination but a continuous journey. We
                    hold ourselves to the highest standards because our clients
                    deserve nothing less.
                  </p>
                  <footer>
                    <div className="font-semibold text-primary-foreground">
                      James Sterling, FCA
                    </div>
                    <div className="text-sm text-primary-foreground/60">
                      Founding Partner
                    </div>
                  </footer>
                </blockquote>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent/20 rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
