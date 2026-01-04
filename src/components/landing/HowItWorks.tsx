import { ClipboardPaste, Wand2, Send } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import HeroMockupDemo from "./HeroMockupDemo";
import { useEffect, useRef, useState } from "react";

const icons = [ClipboardPaste, Wand2, Send];

const HowItWorks = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection Observer to detect when section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t.howItWorks.title}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* Video + Steps Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Animated Demo Video */}
          <div className="animate-fade-in-up order-2 lg:order-1">
            <HeroMockupDemo isPlaying={isVisible} />
          </div>

          {/* Right: Vertical Steps */}
          <div className="space-y-8 order-1 lg:order-2">
            {t.howItWorks.steps.map((step, index) => {
              const Icon = icons[index];
              const stepNumber = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={index}
                  className={`relative flex items-start gap-5 animate-fade-in-up animation-delay-${(index + 1) * 100}`}
                >
                  {/* Step Number & Icon */}
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                      {stepNumber}
                    </span>
                    {/* Connector Line */}
                    {index < t.howItWorks.steps.length - 1 && (
                      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-border"></div>
                    )}
                  </div>

                  {/* Step Content */}
                  <div className="pt-2">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
