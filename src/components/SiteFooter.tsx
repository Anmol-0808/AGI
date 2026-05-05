import AGILogo from "./AGILogo";

const SiteFooter = () => {
  return (
    <footer className="border-t border-border py-12 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <AGILogo size={36} />
              <div>
                <div className="font-semibold">AGI & Associates</div>
                <div className="text-xs text-muted-foreground">Chartered Accountants</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm">
              Helping everyone save taxes legally since 2011.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>📧 info@agipartners.in</li>
              <li>📞 +91 8700856008, 011-41354567</li>
              <li>📍 New Delhi, India</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Income Tax Planning</li>
              <li>GST & Compliance</li>
              <li>Audit & Assurance</li>
              <li>NRI Services</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} AGI & Associates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
