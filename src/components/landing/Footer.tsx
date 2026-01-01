import { useLanguage } from "@/i18n/LanguageContext";
import { Link } from "react-router-dom";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="text-xl font-bold text-primary">GuestSense</span>
            <p className="mt-4 text-background/70 max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.product}</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="#features"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.nav.features}
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">{t.footer.legal}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-of-service"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <a
                  href="mailto:info@guestsense.net"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  info@guestsense.net
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 mt-8 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
