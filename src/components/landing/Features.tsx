import { Shield, Clock, MessageSquare, Sparkles } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const icons = [Shield, Clock, MessageSquare, Sparkles];

const Features = () => {
  const { t } = useLanguage();
  const items = t.features.items;
  const firstRow = items.slice(0, 3);
  const lastRow = items.slice(3);

  return (
    <section id="features" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.features.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.features.subtitle}
          </p>
        </div>

        {/* First row (up to 3 items) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {firstRow.map((feature, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <div
                key={`first-${index}`}
                className={`bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up animation-delay-${(index + 1) * 100}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Last row (remaining items, centered) */}
        {lastRow.length > 0 && (
          <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-center">
            {lastRow.map((feature, index) => {
              const globalIndex = index + 3;
              const Icon = icons[globalIndex] ?? Sparkles;
              const centerTwo = lastRow.length === 2 && index === 0;
              return (
                <div
                  key={`last-${index}`}
                  className={`bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up animation-delay-${(globalIndex + 1) * 100} ${centerTwo ? "lg:col-start-2" : ""}`}
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
