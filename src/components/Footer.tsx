import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();

  const navLinks = [
    { label: "Use cases", href: "/use-cases", isHash: false },
    { label: "Pricing", href: "#pricing", isHash: true },
    { label: "Blog", href: "/blogs", isHash: false },
  ];

  const handleNavClick = (href: string) => {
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
    <footer className="py-12 px-4 bg-background border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-6">
          <Link to="/" className="font-semibold text-lg text-foreground">
            ResearchAI
          </Link>
          
          <nav className="flex flex-wrap justify-center gap-8">
            {navLinks.map((link) => (
              link.isHash ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-muted-foreground hover:text-foreground transition-colors text-small"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-muted-foreground hover:text-foreground transition-colors text-small"
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>
          
          <p className="text-small text-muted-foreground">
            © {currentYear} ResearchAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
