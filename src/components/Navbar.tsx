import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ModeToggle } from "./mode-toggle";

const navItems = ["Docs", "Features", "Pricing", "GitHub"];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        <span className="text-xl font-bold tracking-tight text-foreground">
          <span className="text-gradient-primary">Dev</span>404
        </span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <ModeToggle />
          <button className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:glow-primary-strong hover:brightness-110">
            Get Started
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ModeToggle />
          <button
            className="text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-sm text-muted-foreground hover:text-foreground"
            >
              {item}
            </a>
          ))}
          <button className="mt-2 w-full rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground">
            Get Started
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
