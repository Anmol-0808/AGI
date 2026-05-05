import AGILogo from "./AGILogo";
import ThemeToggle from "./ThemeToggle";

interface NavbarProps {
  activeTab: 'home' | 'nri';
  setActiveTab: (tab: 'home' | 'nri') => void;
}

const Navbar = ({ activeTab, setActiveTab }: NavbarProps) => {
  return (
    <nav className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <AGILogo size={40} />
          <div>
            <span className="font-semibold text-xl">AGI & Associates</span>
            <div className="text-xs text-muted-foreground">Chartered Accountants</div>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-1 bg-secondary rounded-full p-1">
          <button 
            onClick={() => setActiveTab('home')} 
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'home' 
                ? 'bg-primary text-primary-foreground' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            🏠 Home
          </button>
          <button 
            onClick={() => setActiveTab('nri')} 
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              activeTab === 'nri' 
                ? 'bg-accent text-accent-foreground' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            🌍 NRI Portal
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <a
            href="https://wa.me/918700856008"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2 rounded-full font-medium transition-all hover:scale-105"
          >
            Get Started
          </a>
          <ThemeToggle />
        </div>
      </div>
      
      {/* Mobile tabs */}
      <div className="md:hidden flex border-t border-border">
        <button 
          onClick={() => setActiveTab('home')} 
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'home' 
              ? 'bg-primary/20 text-primary border-b-2 border-primary' 
              : 'text-muted-foreground'
          }`}
        >
          🏠 Home
        </button>
        <button 
          onClick={() => setActiveTab('nri')} 
          className={`flex-1 py-3 text-center font-medium ${
            activeTab === 'nri' 
              ? 'bg-accent/20 text-accent border-b-2 border-accent' 
              : 'text-muted-foreground'
          }`}
        >
          🌍 NRI Portal
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
