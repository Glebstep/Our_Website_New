import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Radar } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50 bg-background/60">
      <div className="container px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Radar className="w-6 h-6 text-primary" />
          <span className="font-bold text-lg text-foreground">OpportunityRadar</span>
        </Link>

        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-foreground transition-colors">FAQ</a>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/dashboard">
            <Button variant="hero" size="sm" className="rounded-lg">
              Launch App
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
