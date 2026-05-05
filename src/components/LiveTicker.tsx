import { useState, useEffect } from "react";

const tickerItems = [
  "🟢 ITR filed for Delhi client — ₹2.8L refund processed",
  "🟢 GST registration completed for new export business",
  "🌍 NRI property sale completed — DTAA benefits claimed",
  "🟢 Company incorporation done in 7 days for tech startup",
  "🟢 ROC annual compliance filed for 15 companies"
];

const LiveTicker = () => {
  const [tickerIndex, setTickerIndex] = useState(0);
  const [liveCounter, setLiveCounter] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex(prev => (prev + 1) % tickerItems.length);
      setLiveCounter(prev => prev + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-primary/20 py-2">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-4">
        <span className="flex items-center gap-2 text-primary text-sm font-medium whitespace-nowrap">
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          LIVE
        </span>
        <div className="overflow-hidden flex-1">
          <p className="text-sm text-muted-foreground animate-fade-in" key={tickerIndex}>
            {tickerItems[tickerIndex]}
          </p>
        </div>
        <span className="text-xs text-muted-foreground/60 whitespace-nowrap">
          {1247 + liveCounter} actions today
        </span>
      </div>
    </div>
  );
};

export default LiveTicker;
