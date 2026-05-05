import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Sterling & Co transformed our approach to tax planning. Their strategic insights saved us over £500,000 in the first year alone. The team's expertise is unmatched.",
    author: "Victoria Hammond",
    role: "CEO, Hammond Industries",
    rating: 5,
  },
  {
    quote:
      "After years with larger firms, finding Sterling & Co was refreshing. They combine big-firm expertise with genuine personal attention. They're not just our accountants—they're trusted advisors.",
    author: "Michael Chen",
    role: "Founder, TechVentures Ltd",
    rating: 5,
  },
  {
    quote:
      "The wealth management team helped us structure our family's assets for generational transfer. Their attention to detail and proactive approach gave us complete peace of mind.",
    author: "Elizabeth & Robert Ward",
    role: "Private Clients",
    rating: 5,
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section
      id="testimonials"
      className="py-24 md:py-32 bg-charcoal text-primary-foreground relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--primary-foreground)) 1px, transparent 0)`,
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
              Client Stories
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold">
              Trusted by Industry Leaders
            </h2>
          </div>

          {/* Testimonial Card */}
          <div className="relative">
            <div className="bg-charcoal-soft/50 backdrop-blur-sm rounded-lg p-8 md:p-12 border border-primary-foreground/10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[activeIndex].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-accent text-accent"
                    />
                  )
                )}
              </div>

              {/* Quote */}
              <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-8 min-h-[120px]">
                "{testimonials[activeIndex].quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg">
                    {testimonials[activeIndex].author}
                  </div>
                  <div className="text-primary-foreground/60 text-sm">
                    {testimonials[activeIndex].role}
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex gap-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-3 border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/10 transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-3 border border-primary-foreground/20 rounded-full hover:bg-primary-foreground/10 transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Dots indicator */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-accent w-8"
                      : "bg-primary-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
