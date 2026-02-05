import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Use cases", href: "/use-cases", isHash: false },
    { label: "Pricing", href: "#pricing", isHash: true },
    { label: "Blog", href: "/blogs", isHash: false },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      window.location.href = "/" + href;
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-primary"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-semibold text-lg text-primary-foreground">
            ResearchAI
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              link.isHash ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-[15px]"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-[15px]"
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link 
              to="/sign-in" 
              className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-[15px]"
            >
              Sign in
            </Link>
            <Button 
              variant="secondary" 
              className="rounded-button bg-accent-soft text-foreground hover:bg-accent-soft/80"
              onClick={() => handleNavClick("#cta")}
            >
              Start a study
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary-foreground"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary border-t border-primary-foreground/10">
          <div className="container mx-auto px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              link.isHash ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="block w-full text-left text-primary-foreground/80 hover:text-primary-foreground transition-colors py-2"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block w-full text-left text-primary-foreground/80 hover:text-primary-foreground transition-colors py-2"
                >
                  {link.label}
                </Link>
              )
            ))}
            <div className="pt-4 border-t border-primary-foreground/10 space-y-3">
              <Link 
                to="/sign-in" 
                className="block text-primary-foreground/80 hover:text-primary-foreground transition-colors py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign in
              </Link>
              <Button 
                className="w-full rounded-button bg-accent-soft text-foreground hover:bg-accent-soft/80" 
                variant="secondary"
                onClick={() => handleNavClick("#cta")}
              >
                Start a study
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
