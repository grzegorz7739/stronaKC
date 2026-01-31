import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Package, Send, Users, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import flashLogo from "/flash-logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Odbieram", href: "/odbieram", icon: Package },
    { name: "Nadaję", href: "/nadaje", icon: Send },
    { name: "O nas", href: "/o-nas", icon: Users },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-flash-cream/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={flashLogo} alt="FLASH" className="h-8 md:h-10" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="flex items-center gap-2 text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                <link.icon className="w-4 h-4" />
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="flashOutline" size="default" asChild>
              <Link to="/zaloguj">
                <LogIn className="w-4 h-4" />
                Zaloguj się
              </Link>
            </Button>
            <Button variant="flash" size="default" asChild>
              <Link to="/nadaje">Nadaj paczkę</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-flash-cream border-t border-border">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 py-2 text-foreground/80 hover:text-primary transition-colors font-medium"
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              <Button variant="flashOutline" size="lg" className="w-full" asChild>
                <Link to="/zaloguj" onClick={() => setIsOpen(false)}>
                  <LogIn className="w-4 h-4" />
                  Zaloguj się
                </Link>
              </Button>
              <Button variant="flash" size="lg" className="w-full" asChild>
                <Link to="/nadaje" onClick={() => setIsOpen(false)}>
                  Nadaj paczkę
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
