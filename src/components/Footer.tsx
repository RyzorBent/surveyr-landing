const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = [
    { label: "Features", href: "#features" },
    { label: "Integrations", href: "#integrations" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" }
  ];

  return (
    <footer className="py-12 px-4 bg-muted border-t border-border">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-bold text-xl text-primary">ResearchAI</div>
          
          <nav className="flex flex-wrap justify-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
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
