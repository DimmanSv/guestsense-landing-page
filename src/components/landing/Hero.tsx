import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { appUrlForLanguage } from "@/lib/utils";
import HeroStaticMockup from "./HeroStaticMockup";

const Hero = () => {
  const { t, language } = useLanguage();

  return (
    <section id="hero" className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-2">
              {t.hero.title}{" "}
              <span className="text-primary">{t.hero.titleHighlight}</span>
            </h1>
            <Badge variant="outline" className="mb-6">
              {t.hero.availabilityBadge}
            </Badge>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl text-justify">
              {t.hero.subtitle}
            </p>
            {t.hero.supporting && (
              <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl text-justify">
                {t.hero.supporting}
              </p>
            )}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="group shadow-lg shadow-primary/20">
                <a href={appUrlForLanguage(language)} target="_blank" rel="noopener noreferrer">
                  {t.hero.cta}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#how-it-works">{t.hero.secondaryCta}</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {t.hero.trusted}
            </p>
          </div>

          {/* Right Content - Static Mockup */}
          <div className="animate-fade-in-up animation-delay-200">
            <HeroStaticMockup />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
