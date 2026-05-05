import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Address",
    value: "15 Chancery Lane\nLondon, WC2A 1LF",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+44 (0)20 7123 4567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "enquiries@sterlingco.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon - Fri: 9:00 - 18:00",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-cream-dark">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Contact Info */}
          <div>
            <span className="inline-block text-xs font-medium tracking-[0.2em] uppercase text-accent mb-4">
              Get In Touch
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-6">
              Let's Discuss Your
              <br />
              <span className="text-gradient-gold">Financial Future</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Ready to take control of your finances? Schedule a complimentary
              consultation with our team. We'll discuss your goals and outline
              how we can help you achieve them.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      {item.label}
                    </div>
                    <div className="font-medium whitespace-pre-line">
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-background rounded-lg shadow-card p-8 md:p-10">
            <h3 className="font-serif text-2xl font-semibold mb-2">
              Request a Consultation
            </h3>
            <p className="text-sm text-muted-foreground mb-8">
              Complete the form below and we'll be in touch within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2"
                  >
                    Full Name
                  </label>
                  <Input
                    id="name"
                    placeholder="John Smith"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium mb-2"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+44 (0)7XXX XXXXXX"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  How Can We Help?
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your requirements..."
                  rows={4}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                />
              </div>

              <Button variant="hero" size="xl" type="submit" className="w-full">
                Send Enquiry
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                By submitting, you agree to our Privacy Policy. We respect your
                data.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
