import { useState } from "react";

const countryTaxData: Record<string, {
  name: string;
  flag: string;
  hasDTAA: boolean | string;
  incomeTax: number | string;
  capitalGainsTax: number | string;
  dividendTax: number | string;
  indiaWithholding: { dividend: number; interest: number; royalty: number };
  highlights: string[];
}> = {
  'AE': { name: 'UAE', flag: '🇦🇪', hasDTAA: true, incomeTax: 0, capitalGainsTax: 0, dividendTax: 0, indiaWithholding: { dividend: 10, interest: 12.5, royalty: 10 }, highlights: ['No personal income tax', 'DTAA benefit on India income', 'Easy fund transfer'] },
  'US': { name: 'USA', flag: '🇺🇸', hasDTAA: true, incomeTax: '10-37', capitalGainsTax: '0-20', dividendTax: '0-20', indiaWithholding: { dividend: 15, interest: 15, royalty: 15 }, highlights: ['DTAA prevents double taxation', 'FBAR/FATCA compliance required', 'Tax credit available'] },
  'GB': { name: 'United Kingdom', flag: '🇬🇧', hasDTAA: true, incomeTax: '20-45', capitalGainsTax: '10-20', dividendTax: '8.75-39.35', indiaWithholding: { dividend: 10, interest: 15, royalty: 15 }, highlights: ['Strong DTAA benefits', 'Remittance basis option', 'Pension planning opportunities'] },
  'SG': { name: 'Singapore', flag: '🇸🇬', hasDTAA: true, incomeTax: '0-22', capitalGainsTax: 0, dividendTax: 0, indiaWithholding: { dividend: 10, interest: 15, royalty: 10 }, highlights: ['No capital gains tax', 'Territorial tax system', 'Efficient fund transfer'] },
  'CA': { name: 'Canada', flag: '🇨🇦', hasDTAA: true, incomeTax: '15-33', capitalGainsTax: '50% inclusion', dividendTax: 'Grossed up', indiaWithholding: { dividend: 15, interest: 15, royalty: 15 }, highlights: ['Tax treaty benefits', 'Foreign tax credit', 'RRSP/TFSA planning'] },
  'AU': { name: 'Australia', flag: '🇦🇺', hasDTAA: true, incomeTax: '19-45', capitalGainsTax: '50% discount', dividendTax: 'Franking', indiaWithholding: { dividend: 15, interest: 15, royalty: 15 }, highlights: ['CGT discount for long-term', 'Superannuation benefits', 'Strong treaty'] },
  'DE': { name: 'Germany', flag: '🇩🇪', hasDTAA: true, incomeTax: '14-45', capitalGainsTax: 25, dividendTax: 25, indiaWithholding: { dividend: 10, interest: 10, royalty: 10 }, highlights: ['Solidarity surcharge', 'Church tax considerations', 'Strong DTAA'] },
  'QA': { name: 'Qatar', flag: '🇶🇦', hasDTAA: true, incomeTax: 0, capitalGainsTax: 0, dividendTax: 0, indiaWithholding: { dividend: 10, interest: 10, royalty: 10 }, highlights: ['No personal tax', 'Easy fund transfer', 'DTAA benefits'] },
  'SA': { name: 'Saudi Arabia', flag: '🇸🇦', hasDTAA: true, incomeTax: 0, capitalGainsTax: 0, dividendTax: 0, indiaWithholding: { dividend: 5, interest: 10, royalty: 10 }, highlights: ['Zero personal tax', 'Zakat for citizens only', 'Favorable treaty'] },
  'OTHER': { name: 'Other Countries', flag: '🌍', hasDTAA: 'Varies', incomeTax: 'Varies', capitalGainsTax: 'Varies', dividendTax: 'Varies', indiaWithholding: { dividend: 20, interest: 20, royalty: 20 }, highlights: ['Country-specific analysis needed', 'We cover 90+ countries', 'Custom solutions'] }
};

const CountryTaxCalculator = () => {
  const [selectedCountry, setSelectedCountry] = useState('');

  const generateShareableReport = () => {
    const country = countryTaxData[selectedCountry];
    if (!country) return '';
    return `🌍 India Tax Report for ${country.flag} ${country.name} NRIs\n\n📊 Tax Rates:\n• Income Tax: ${country.incomeTax}%\n• Capital Gains: ${country.capitalGainsTax}%\n\n🇮🇳 India Withholding (DTAA):\n• Dividend: ${country.indiaWithholding.dividend}%\n• Interest: ${country.indiaWithholding.interest}%\n\n📞 Contact: info@agipartners.in`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied!');
  };

  const country = countryTaxData[selectedCountry];

  return (
    <section className="py-12 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">
            Check Your <span className="text-accent">Country-Specific</span> Tax Liability
          </h2>
          <p className="text-muted-foreground">
            Select your country of residence to see applicable tax rates and DTAA benefits
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Country selector */}
          <div className="bg-secondary/80 border border-border rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">Select Your Country</h3>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {Object.entries(countryTaxData).map(([code, data]) => (
                <button 
                  key={code} 
                  onClick={() => setSelectedCountry(code)} 
                  className={`p-3 rounded-xl text-center transition-all ${
                    selectedCountry === code 
                      ? 'bg-accent/20 border-2 border-accent' 
                      : 'bg-muted/50 border border-border hover:border-accent/50'
                  }`}
                >
                  <div className="text-2xl mb-1">{data.flag}</div>
                  <div className="text-xs text-foreground/80 truncate">{data.name}</div>
                </button>
              ))}
            </div>
            
            {country && (
              <div className="mt-6 p-4 bg-muted/50 rounded-xl">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{country.flag}</span>
                  <div>
                    <h4 className="text-xl font-bold">{country.name}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      country.hasDTAA === true 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {country.hasDTAA === true ? '✓ DTAA Available' : 'DTAA Status Varies'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Tax details */}
          <div className="bg-secondary/80 border border-border rounded-2xl p-6">
            {country ? (
              <>
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-semibold">Tax Liability Overview</h3>
                  <button 
                    onClick={() => copyToClipboard(generateShareableReport())} 
                    className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm hover:bg-accent/30 transition-colors"
                  >
                    📋 Copy & Share
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-xl">
                    <h4 className="text-sm text-muted-foreground mb-3">{country.name} Tax Rates</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-foreground">{country.incomeTax}%</div>
                        <div className="text-xs text-muted-foreground">Income Tax</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-foreground">{country.capitalGainsTax}%</div>
                        <div className="text-xs text-muted-foreground">Capital Gains</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-foreground">{country.dividendTax}%</div>
                        <div className="text-xs text-muted-foreground">Dividend</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
                    <h4 className="text-sm text-primary mb-3">🇮🇳 India Withholding Tax (with DTAA)</h4>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-xl font-bold text-primary">{country.indiaWithholding.dividend}%</div>
                        <div className="text-xs text-muted-foreground">Dividend</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-primary">{country.indiaWithholding.interest}%</div>
                        <div className="text-xs text-muted-foreground">Interest</div>
                      </div>
                      <div>
                        <div className="text-xl font-bold text-primary">{country.indiaWithholding.royalty}%</div>
                        <div className="text-xs text-muted-foreground">Royalty</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-muted/50 rounded-xl">
                    <h4 className="text-sm text-muted-foreground mb-3">Key Benefits</h4>
                    <ul className="space-y-2">
                      {country.highlights.map((h, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <span className="text-accent">✓</span>
                          <span className="text-foreground/80">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <div className="text-6xl mb-4">🌍</div>
                  <p>Select a country to see tax details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryTaxCalculator;
