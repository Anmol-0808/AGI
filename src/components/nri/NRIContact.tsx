const NRIContact = () => {
  const gmailComposeUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=info@agipartners.in&su=NRI%20tax%20consultation%20request";

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Questions? We're Here to Help</h2>
        <p className="text-muted-foreground mb-8">Available across all time zones</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-border px-8 py-4 rounded-full font-semibold text-lg hover:bg-secondary transition-all inline-flex items-center justify-center gap-2"
          >
            <span aria-hidden="true">&#128231;</span> Email Us
          </a>
          <a
            href="https://wa.me/918700856008"
            className="bg-green-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-green-500 transition-all inline-flex items-center justify-center gap-2"
          >
            <span aria-hidden="true">&#128172;</span> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default NRIContact;
