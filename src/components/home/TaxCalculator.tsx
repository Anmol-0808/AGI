import { useMemo, useState } from "react";

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.max(0, Math.round(value)));

const calculateSlabTax = (
  income: number,
  slabs: Array<{ limit: number; rate: number }>
) => {
  let tax = 0;
  let previousLimit = 0;

  for (const slab of slabs) {
    if (income <= previousLimit) break;

    const taxableAmount = Math.min(income, slab.limit) - previousLimit;
    tax += taxableAmount * slab.rate;
    previousLimit = slab.limit;
  }

  return tax;
};

const oldRegimeSlabs = [
  { limit: 250000, rate: 0 },
  { limit: 500000, rate: 0.05 },
  { limit: 1000000, rate: 0.2 },
  { limit: Infinity, rate: 0.3 },
];

const newRegimeSlabs = [
  { limit: 400000, rate: 0 },
  { limit: 800000, rate: 0.05 },
  { limit: 1200000, rate: 0.1 },
  { limit: 1600000, rate: 0.15 },
  { limit: 2000000, rate: 0.2 },
  { limit: 2400000, rate: 0.25 },
  { limit: Infinity, rate: 0.3 },
];

const TaxCalculator = () => {
  const [annualIncome, setAnnualIncome] = useState(1200000);
  const [deductions, setDeductions] = useState(150000);

  const result = useMemo(() => {
    const standardDeduction = 75000;
    const oldTaxableIncome = Math.max(0, annualIncome - deductions - 50000);
    const newTaxableIncome = Math.max(0, annualIncome - standardDeduction);

    let oldTax = calculateSlabTax(oldTaxableIncome, oldRegimeSlabs);
    let newTax = calculateSlabTax(newTaxableIncome, newRegimeSlabs);

    if (oldTaxableIncome <= 500000) oldTax = 0;
    if (newTaxableIncome <= 1200000) newTax = 0;

    const oldTaxWithCess = oldTax * 1.04;
    const newTaxWithCess = newTax * 1.04;
    const savings = Math.abs(oldTaxWithCess - newTaxWithCess);
    const recommendedRegime =
      oldTaxWithCess <= newTaxWithCess ? "Old Regime" : "New Regime";

    return {
      oldTax: oldTaxWithCess,
      newTax: newTaxWithCess,
      oldTaxableIncome,
      newTaxableIncome,
      savings,
      recommendedRegime,
    };
  }, [annualIncome, deductions]);

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Find Your Better <span className="text-primary">Tax Regime</span>
          </h2>
          <p className="text-muted-foreground">
            Compare old and new regime tax in seconds with a simple estimate.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-secondary/80 border border-border rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">Enter Your Details</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Use annual income before tax and total deductions available under
              the old regime.
            </p>

            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-muted-foreground">
                    Annual Income
                  </label>
                  <span className="text-primary font-semibold">
                    {formatCurrency(annualIncome)}
                  </span>
                </div>
                <input
                  type="range"
                  min="300000"
                  max="5000000"
                  step="50000"
                  value={annualIncome}
                  onChange={(event) => setAnnualIncome(Number(event.target.value))}
                  className="w-full accent-primary"
                />
                <input
                  type="number"
                  min="0"
                  value={annualIncome}
                  onChange={(event) => setAnnualIncome(Number(event.target.value))}
                  className="mt-3 w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm text-muted-foreground">
                    Old Regime Deductions
                  </label>
                  <span className="text-cyan font-semibold">
                    {formatCurrency(deductions)}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1000000"
                  step="25000"
                  value={deductions}
                  onChange={(event) => setDeductions(Number(event.target.value))}
                  className="w-full accent-cyan"
                />
                <input
                  type="number"
                  min="0"
                  value={deductions}
                  onChange={(event) => setDeductions(Number(event.target.value))}
                  className="mt-3 w-full bg-muted border border-border rounded-xl px-4 py-3 text-foreground focus:border-cyan focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-secondary/80 border border-primary/30 rounded-2xl p-6">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold">Estimated Result</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Includes 4% health and education cess.
                </p>
              </div>
              <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs whitespace-nowrap">
                AY 2026-27
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-muted/50 rounded-xl">
                <div className="text-sm text-muted-foreground mb-2">
                  Old Regime Tax
                </div>
                <div className="text-2xl font-bold text-primary">
                  {formatCurrency(result.oldTax)}
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Taxable income: {formatCurrency(result.oldTaxableIncome)}
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-xl">
                <div className="text-sm text-muted-foreground mb-2">
                  New Regime Tax
                </div>
                <div className="text-2xl font-bold text-cyan">
                  {formatCurrency(result.newTax)}
                </div>
                <div className="text-xs text-muted-foreground mt-2">
                  Taxable income: {formatCurrency(result.newTaxableIncome)}
                </div>
              </div>
            </div>

            <div className="p-5 bg-gradient-to-r from-primary/10 via-cyan/10 to-primary/10 border border-primary/20 rounded-2xl mb-6">
              <div className="text-sm text-muted-foreground mb-1">
                Recommended Option
              </div>
              <div className="text-3xl font-bold text-gradient-emerald mb-2">
                {result.recommendedRegime}
              </div>
              <p className="text-sm text-foreground/80">
                Estimated savings:{" "}
                <span className="font-semibold text-primary">
                  {formatCurrency(result.savings)}
                </span>
              </p>
            </div>

            <div className="text-sm text-muted-foreground">
              This is a simplified estimate for individuals below 60 years. It
              excludes surcharge, special income rates, capital gains, and
              case-specific exemptions.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TaxCalculator;
