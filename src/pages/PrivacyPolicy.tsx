import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";
import { landingPathForLanguage } from "@/lib/utils";

const PrivacyPolicy = () => {
  const { language, t } = useLanguage();

  // Helper to determine paragraph type and render accordingly
  const renderParagraph = (text: string, index: number) => {
    // First paragraph is always the "Last updated" date
    if (index === 0) {
      return (
        <p key={index} className="text-sm text-muted-foreground mb-6">
          {text}
        </p>
      );
    }

    // Numbered section headers (e.g., "1. Information We Collect")
    if (/^\d+\.\s/.test(text)) {
      return (
        <h2 key={index} className="text-lg font-bold text-foreground mt-8 mb-3">
          {text}
        </h2>
      );
    }

    // Bullet points
    if (text.startsWith("•")) {
      return (
        <li key={index} className="text-foreground ml-6 mb-1">
          {text.substring(1).trim()}
        </li>
      );
    }

    // Sub-section headers (shorter text without bullet, not starting with number, typically bold)
    // These are typically short phrases that act as sub-headers
    const isSubHeader = 
      text.length < 60 && 
      !text.startsWith("•") && 
      !/^\d+\./.test(text) &&
      !text.includes(":") &&
      index > 1;

    if (isSubHeader) {
      return (
        <h3 key={index} className="text-base font-semibold text-foreground mt-4 mb-2">
          {text}
        </h3>
      );
    }

    // Regular paragraphs
    return (
      <p key={index} className="text-foreground text-justify mb-3 leading-relaxed">
        {text}
      </p>
    );
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-6">
          <Link to={landingPathForLanguage(language)} className="text-sm text-muted-foreground hover:text-foreground">
            {t.privacyPage.back}
          </Link>
        </div>
        
        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t.privacyPage.title}
        </h1>
        
        {/* Content with proper styling */}
        <div className="mt-4">
          {t.privacyPage.paragraphs.map((p, i) => renderParagraph(p, i))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
