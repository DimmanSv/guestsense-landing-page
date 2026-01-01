import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { appUrl } from "@/lib/utils";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="hero" className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              {t.hero.title}{" "}
              <span className="text-primary">{t.hero.titleHighlight}</span>
            </h1>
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
                <a href={appUrl()} target="_blank" rel="noopener noreferrer">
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

          {/* Right Content - Mockup */}
          <div className="animate-fade-in-up animation-delay-200">
            <div className="relative">
              {/* Browser Mockup */}
              <div className="bg-card rounded-xl shadow-2xl border border-border overflow-hidden w-full sm:max-w-xl mx-auto lg:mx-0">
                {/* Browser Header */}
                <div className="bg-muted px-4 py-3 flex items-center space-x-2 border-b border-border">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-destructive/60"></div>
                    <div className="w-3 h-3 rounded-full bg-chart-4"></div>
                    <div className="w-3 h-3 rounded-full bg-chart-2"></div>
                  </div>
                  <div className="flex-1 ml-4">
                    <div className="bg-background rounded-md px-3 py-1 text-xs text-muted-foreground max-w-xs">
                      app.guestsense.net
                    </div>
                  </div>
                </div>
                {/* App Content */}
                <div className="p-6 sm:p-8 bg-background">
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm font-medium text-foreground mb-2">
                        {t.hero.guestReview}
                      </p>
                      <p className="text-sm text-muted-foreground text-justify">
                        {t.hero.guestReviewText}
                      </p>
                    </div>
                    <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
                      <p className="text-sm font-medium text-foreground mb-2">
                        {t.hero.aiReply}
                      </p>
                      <p className="text-sm text-muted-foreground text-justify">
                        {t.hero.aiReplyText}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-9 bg-primary rounded-md flex-1 flex items-center justify-center text-primary-foreground text-sm font-medium">
                        {t.hero.copyReply}
                      </div>
                      <div className="h-9 bg-muted rounded-md px-4 flex items-center text-sm text-muted-foreground">
                        {t.hero.regenerate}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -z-10 -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 -bottom-4 -left-4 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
