import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Copy, ThumbsUp, ThumbsDown, Info } from "lucide-react";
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
                <div className="p-6 bg-background space-y-5">
                  {/* Listing Location */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      {t.hero.mockup.listingLocationLabel}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                          {t.hero.mockup.streetAddressLabel}
                          <Info className="h-3 w-3 text-muted-foreground" />
                        </label>
                        <div className="bg-muted border border-border rounded-lg px-3 py-2">
                          <span className="text-sm text-muted-foreground">{t.hero.mockup.streetAddressPlaceholder}</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                          {t.hero.mockup.cityLabel}
                          <Info className="h-3 w-3 text-muted-foreground" />
                        </label>
                        <div className="bg-muted border border-border rounded-lg px-3 py-2">
                          <span className="text-sm text-muted-foreground">{t.hero.mockup.cityPlaceholder}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Guest Review Input */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      {t.hero.mockup.guestReviewLabel}
                    </label>
                    <div className="bg-muted border border-border rounded-lg p-3 min-h-[100px]">
                      <p className="text-sm text-muted-foreground">
                        {t.hero.mockup.guestReviewPlaceholder}
                      </p>
                    </div>
                  </div>

                  {/* Date of Stay Input */}
                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
                      {t.hero.mockup.dateOfStayLabel}
                      <Info className="h-3.5 w-3.5 text-muted-foreground" />
                    </label>
                    <div className="bg-muted border border-border rounded-lg px-3 py-2.5 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">04-01-2026</span>
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button className="w-full" size="lg">
                    {t.hero.mockup.tryNewResponse}
                  </Button>

                  {/* Suggested Reply Card */}
                  <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="text-sm font-semibold text-foreground">
                          {t.hero.mockup.suggestedReplyTitle}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {t.hero.mockup.suggestedReplySubtitle}
                        </p>
                      </div>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 my-2">
                      <span className="text-xs text-muted-foreground">{t.hero.mockup.wasHelpful}</span>
                      <ThumbsUp className="h-4 w-4 text-chart-4 cursor-pointer hover:scale-110 transition-transform" />
                      <ThumbsDown className="h-4 w-4 text-chart-4 cursor-pointer hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-sm text-primary">
                      {t.hero.mockup.suggestedReplyText}
                    </p>
                  </div>

                  {/* Dispute Card */}
                  <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="text-sm font-semibold text-foreground">
                          {t.hero.mockup.disputeTitle}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {t.hero.mockup.disputeSubtitle}
                        </p>
                      </div>
                      <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Copy className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-primary mt-2">
                      {t.hero.mockup.disputeText}
                    </p>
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
