import { Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

const HeroStaticMockup = () => {
  const { t, language } = useLanguage();

  return (
    <div className="relative">
      {/* Browser Mockup */}
      <div className="bg-card rounded-xl shadow-2xl border border-border overflow-hidden w-full sm:max-w-lg mx-auto lg:mx-0">
        {/* Browser Header */}
        <div className="bg-muted px-4 py-3 flex items-center space-x-2 border-b border-border">
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-destructive/60"></div>
            <div className="w-3 h-3 rounded-full bg-chart-4"></div>
            <div className="w-3 h-3 rounded-full bg-chart-2"></div>
          </div>
          <div className="flex-1 ml-4">
            <div className="bg-background rounded-md px-3 py-1 text-xs text-muted-foreground max-w-xs">
              app.uprevue.com
            </div>
          </div>
        </div>
        
        {/* App Content */}
        <div className="p-6 bg-background space-y-4 max-h-[420px] overflow-y-auto overflow-x-hidden">
          {/* Guest Review Input */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              {t.hero.mockup.guestReviewLabel}
            </label>
            <div className="bg-muted border border-border rounded-lg p-3 min-h-[80px]">
              <p className="text-sm text-muted-foreground">
                {t.hero.mockup.guestReviewPlaceholder}
              </p>
            </div>
          </div>

          {/* City and Region Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* City Field */}
            <div>
              <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                {t.hero.mockup.cityLabel}
                <Info className="h-3 w-3 text-muted-foreground" />
              </label>
              <div className="bg-muted border border-border rounded-lg px-3 py-2">
                <span className="text-sm text-muted-foreground">
                  {t.hero.mockup.cityPlaceholder}
                </span>
              </div>
            </div>

            {/* Region Field */}
            <div>
              <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                {t.hero.mockup.regionLabel}
                <Info className="h-3 w-3 text-muted-foreground" />
              </label>
              <div className="bg-muted border border-border rounded-lg px-3 py-2">
                <span className="text-sm text-muted-foreground">
                  {t.hero.mockup.regionPlaceholder}
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button (disabled to prevent interaction) */}
          <Button className="w-full" size="lg" disabled aria-disabled={true} tabIndex={-1}>
            {language === "el" ? "Δημιουργία Απάντησης" : "Generate Response"}
          </Button>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute -z-10 -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -z-10 -bottom-4 -left-4 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
    </div>
  );
};

export default HeroStaticMockup;
