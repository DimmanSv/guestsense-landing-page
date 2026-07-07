import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { appUrlForLanguage } from "@/lib/utils";
import type { Language } from "@/i18n/translations";

const landingPathForLanguage = (lang: Language) => (lang === "el" ? "/gr" : "/en");

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const switchLanguage = (lang: Language) => {
    navigate(`${landingPathForLanguage(lang)}${location.hash}`);
  };

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.howItWorks, href: "#how-it-works" },
    { label: t.nav.faq, href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo using PNG mask to inherit color */}
          <a href={landingPathForLanguage(language)} aria-label="UpRevue home" className="flex items-center space-x-2">
            <span aria-hidden className="brand-logo h-10 w-10 text-primary" />
            <span className="text-xl font-bold text-primary">UpRevue</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Toggle + Desktop CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center border border-border rounded-md overflow-hidden divide-x divide-border shadow-sm">
              <button
                onClick={() => switchLanguage("el")}
                className={`px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                  language === "el"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                ΕΛ
              </button>
              <button
                onClick={() => switchLanguage("en")}
                className={`px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                  language === "en"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                EN
              </button>
            </div>
            <Button asChild>
              <a href={appUrlForLanguage(language)} target="_blank" rel="noopener noreferrer">{t.nav.getStarted}</a>
            </Button>
          </div>

          {/* Mobile Controls: Language Toggle + Menu Button (no Get Started) */}
          <div className="md:hidden flex items-center gap-2">
            <div className="flex items-center border border-border rounded-md overflow-hidden divide-x divide-border">
              <button
                onClick={() => switchLanguage("el")}
                className={`px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                  language === "el"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                ΕΛ
              </button>
              <button
                onClick={() => switchLanguage("en")}
                className={`px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${
                  language === "en"
                    ? "bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                EN
              </button>
            </div>
            <button
              className="p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base py-2 text-muted-foreground hover:text-foreground transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
