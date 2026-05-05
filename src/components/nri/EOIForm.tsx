import { useState } from "react";

const countryOptions = [
  { code: 'AE', name: 'UAE', flag: '🇦🇪' },
  { code: 'US', name: 'USA', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'QA', name: 'Qatar', flag: '🇶🇦' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'OTHER', name: 'Other Countries', flag: '🌍' },
];

const serviceOptions = [
  { id: 'property', label: '🏠 Property Sale/Purchase' },
  { id: 'tax', label: '📊 Tax Planning & Filing' },
  { id: 'business', label: '🏢 Business Setup in India' },
  { id: 'investment', label: '💹 Investment Advisory' },
];

const EOIForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    services: [] as string[],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const toggleService = (serviceId: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter(s => s !== serviceId)
        : [...prev.services, serviceId]
    }));
  };

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-gradient-to-br from-accent/10 to-orange/10 border border-accent/20 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Express Your Interest</h2>
            <p className="text-muted-foreground">
              Get a personalized tax-saving strategy based on your country and situation
            </p>
          </div>
          
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-accent focus:outline-none" 
                    placeholder="Your name" 
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Email *</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-accent focus:outline-none" 
                    placeholder="your@email.com" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Country of Residence *</label>
                  <select 
                    required 
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-accent focus:outline-none" 
                    value={formData.country} 
                    onChange={(e) => setFormData({...formData, country: e.target.value})}
                  >
                    <option value="">Select country</option>
                    {countryOptions.map(country => (
                      <option key={country.code} value={country.code}>
                        {country.flag} {country.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-muted-foreground mb-2">Phone (with country code)</label>
                  <input 
                    type="tel" 
                    className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-accent focus:outline-none" 
                    placeholder="+971 50 123 4567" 
                    value={formData.phone} 
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm text-muted-foreground mb-3">Services Interested In</label>
                <div className="grid grid-cols-2 gap-3">
                  {serviceOptions.map((service) => (
                    <label 
                      key={service.id} 
                      className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl cursor-pointer hover:bg-muted transition-colors"
                    >
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 accent-accent" 
                        checked={formData.services.includes(service.id)} 
                        onChange={() => toggleService(service.id)}
                      />
                      <span className="text-sm text-foreground/80">{service.label}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-gradient-amber text-accent-foreground py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all"
              >
                Submit Expression of Interest →
              </button>
              <p className="text-center text-muted-foreground text-sm">
                We'll respond within 24 hours with a personalized consultation plan
              </p>
            </form>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
              <p className="text-muted-foreground mb-6">
                Your expression of interest has been received. Our NRI specialist will contact you within 24 hours.
              </p>
              <button 
                onClick={() => { 
                  setSubmitted(false); 
                  setFormData({ name: '', email: '', phone: '', country: '', services: [] }); 
                }} 
                className="text-accent hover:underline"
              >
                Submit another inquiry
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default EOIForm;
