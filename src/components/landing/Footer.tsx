import { useLanguage } from "@/i18n/LanguageContext";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { privacyPolicyPath, termsOfServicePath } from "@/lib/utils";

const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand image + tagline with availability badge */}
          <div className="md:col-span-2 flex items-center gap-4 md:-ml-8">
            <img
              src="/footericon.png"
              alt="UpRevue"
              className="h-32 w-auto pl-[31px]"
            />
            <div className="flex flex-col items-start">
              <span className="text-background/70">
                {t.footer.tagline}
              </span>
              <Badge variant="outline" className="mt-2 text-background/70 border-none pl-0 pr-2 py-0">
                {t.hero.availabilityBadge}
              </Badge>
            </div>
          </div>

          {/* Links */}
          <div className="md:justify-self-end md:ml-4 md:translate-x-12 lg:translate-x-16">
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
          <div className="md:justify-self-end">
            <h4 className="font-semibold mb-4">{t.footer.legal}</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to={privacyPolicyPath(language)}
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  to={termsOfServicePath(language)}
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link
                  to="/cookies-policy"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  {t.footer.cookies}
                </Link>
              </li>
              <li>
                <a
                  href="mailto:info@uprevue.com"
                  className="text-background/70 hover:text-background transition-colors"
                >
                  info@uprevue.com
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
