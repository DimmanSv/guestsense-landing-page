import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const TermsOfService = () => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-6">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            {t.termsPage.back}
          </Link>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{t.termsPage.title}</h1>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          {t.termsPage.paragraphs.map((p, i) => (
            <p key={i} className="text-justify">{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
