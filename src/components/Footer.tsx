import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Features", href: "#features", isHash: true },
    { label: "How it works", href: "#how-it-works", isHash: true },
    { label: "Pricing", href: "#pricing", isHash: true },
    { label: "Use Cases", href: "/use-cases", isHash: false },
    { label: "Blog", href: "/blogs", isHash: false },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 px-4 bg-muted border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col items-center gap-6">
          <Link to="/" className="font-bold text-xl text-primary">ResearchAI</Link>
          
          <nav className="flex flex-wrap justify-center gap-6">
            {navLinks.map((link) => (
              link.isHash ? (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              )
            ))}
          </nav>
          
          <p className="text-sm text-muted-foreground">
            © {currentYear} ResearchAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
