const CTASection = () => {
  const gmailComposeUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=info@agipartners.in&su=Free%20tax%20health%20checkup%20request";

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-gradient-to-r from-primary/10 via-cyan/10 to-primary/10 border border-primary/20 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Save More on Taxes?</h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get a free tax health checkup. We'll identify opportunities you might be missing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/918700856008" 
              className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-500 transition-all inline-flex items-center justify-center gap-2"
            >
              <span>💬</span> WhatsApp Us
            </a>
            <a 
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border px-8 py-4 rounded-full font-semibold text-lg hover:bg-secondary transition-all"
            >
              📧 Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
