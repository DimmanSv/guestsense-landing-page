import { ClipboardPaste, Wand2, Send, Play } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import HeroMockupDemo from "./HeroMockupDemo";
import { useRef, useState } from "react";

const icons = [ClipboardPaste, Wand2, Send];

const HowItWorks = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [resultsVisible, setResultsVisible] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleAnimationComplete = () => {
    setIsPlaying(false);
  };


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

        {/* Mobile Steps - Above mockup */}
        <div className="lg:hidden animate-fade-in-up mb-4 border border-border rounded-xl bg-muted/30 p-4">
          <div className="flex justify-around">
            {t.howItWorks.steps.map((step, index) => {
              const Icon = icons[index];
              const stepNumber = String(index + 1).padStart(2, "0");
              return (
                <div key={index} className="flex flex-col items-center text-center max-w-[100px]">
                  <div className="relative mb-2">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-4 w-4 text-primary" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[8px] font-bold flex items-center justify-center">
                      {stepNumber}
                    </span>
                  </div>
                  <h3 className="text-xs font-semibold text-foreground">{step.title}</h3>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop: Side-by-side layout - Mockup + Infographics */}
        <div className="animate-fade-in-up flex flex-col lg:flex-row lg:items-center lg:gap-12">
          {/* Mockup Container with Video */}
          <div className="relative bg-card border border-border rounded-2xl shadow-xl h-[620px] md:h-[720px] lg:h-[520px] lg:flex-1 overflow-y-auto lg:overflow-hidden">
            {/* Play Button Overlay */}
            {!isPlaying && (
              <div 
                className="absolute inset-0 z-20 flex items-center justify-center bg-background/60 backdrop-blur-sm cursor-pointer transition-opacity duration-300 hover:bg-background/50"
                onClick={handlePlay}
              >
                <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-200">
                  <Play className="h-8 w-8 text-primary-foreground ml-1" />
                </div>
              </div>
            )}

            <div className="h-full">
              {/* Animated Demo Video */}
              <div
                className={`flex ${resultsVisible ? "items-start" : "items-center"} lg:items-center justify-center p-6 lg:p-8 h-full transition-all duration-500`}
              >
                <div className="w-full flex items-center justify-center">
                  <HeroMockupDemo
                    isPlaying={isPlaying}
                    onResultsVisibilityChange={(visible) => setResultsVisible(visible)}
                    onAnimationComplete={handleAnimationComplete}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Infographics - Right side, no container */}
          <div className="hidden lg:flex flex-col gap-8 lg:w-[340px] flex-shrink-0">
            {t.howItWorks.steps.map((step, index) => {
              const Icon = icons[index];
              const stepNumber = String(index + 1).padStart(2, "0");
              return (
                <div key={index} className="flex items-start gap-4">
                  {/* Icon with badge */}
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                      {stepNumber}
                    </span>
                  </div>
                  {/* Text content */}
                  <div className="pt-1">
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {step.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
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
