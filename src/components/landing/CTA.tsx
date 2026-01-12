import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { appUrlForLanguage } from "@/lib/utils";

const CTA = () => {
  const { t, language } = useLanguage();

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            {t.cta.title}
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            {t.cta.subtitle}
          </p>
          <Button
            size="lg"
            variant="secondary"
            asChild
            className="group bg-white text-primary hover:bg-white/90"
          >
            <a href={appUrlForLanguage(language)} target="_blank" rel="noopener noreferrer">
              {t.cta.button}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
