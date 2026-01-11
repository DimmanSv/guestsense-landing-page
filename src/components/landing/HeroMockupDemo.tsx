import { useState, useEffect, useCallback, useRef } from "react";
import { Copy, ThumbsUp, ThumbsDown, Info, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

// Demo content - language-specific
const DEMO_DATA_EN = {
  city: "Athens",
  region: "Glyfada",
  guestReview: "I didn't like the area, it was noisy, so I'm giving the host a low rating.",
  suggestedReply: "Thank you for sharing your thoughts about your stay. Glyfada is a lively suburb of Athens, which can lead to some local noise during busy times. The area's vibrant character is appreciated by many guests, but we understand preferences may vary. Please reach out directly if there's anything more we can do to improve for future visitors.",
  disputeText: "This guest's low rating is based on neighborhood noise, which is outside the host's control, and we respectfully request Airbnb's review for potential removal."
};

const DEMO_DATA_EL = {
  city: "Αθήνα",
  region: "Γλυφάδα",
  guestReview: "Δεν μου άρεσε η περιοχή, είχε θόρυβο, γι' αυτό δίνω χαμηλή βαθμολογία στον οικοδεσπότη.",
  suggestedReply: "Ευχαριστούμε που μοιραστήκατε τις σκέψεις σας για τη διαμονή σας. Η Γλυφάδα είναι ένα ζωντανό προάστιο της Αθήνας, που μπορεί να έχει τοπικό θόρυβο σε ώρες αιχμής. Ο ζωντανός χαρακτήρας της περιοχής εκτιμάται από πολλούς επισκέπτες, αλλά κατανοούμε ότι οι προτιμήσεις διαφέρουν.",
  disputeText: "Η χαμηλή βαθμολογία αυτού του επισκέπτη βασίζεται στον θόρυβο της γειτονιάς, ο οποίος είναι εκτός ελέγχου του οικοδεσπότη, και ζητάμε ευγενικά την αξιολόγηση της Airbnb για πιθανή αφαίρεση."
};

type AnimationStep = 
  | "idle"
  | "move-to-review"
  | "click-review"
  | "type-review"
  | "move-to-city"
  | "click-city"
  | "type-city"
  | "move-to-region"
  | "click-region"
  | "fill-region"
  | "move-to-button"
  | "click-button"
  | "show-results"
  | "scroll-down"
  | "move-to-copy-reply"
  | "click-copy-reply"
  | "show-reply-tooltip"
  | "move-to-copy-dispute"
  | "click-copy-dispute"
  | "show-dispute-tooltip"
  | "complete";

// Field positions (relative percentages within the mockup) - adjusted for better cursor alignment
const POSITIONS = {
  "review": { x: 50, y: 28 },
  "city": { x: 25, y: 60 },
  "region": { x: 75, y: 60 },
  "button": { x: 50, y: 78 },
  "copy-reply": { x: 93, y: 68 },
  "copy-dispute": { x: 93, y: 108 },
  "idle": { x: 85, y: 5 }
};

interface HeroMockupDemoProps {
  isPlaying?: boolean;
  onResultsVisibilityChange?: (visible: boolean) => void;
  onAnimationComplete?: () => void;
}

const HeroMockupDemo = ({ isPlaying = true, onResultsVisibilityChange, onAnimationComplete }: HeroMockupDemoProps) => {
  const { t, language } = useLanguage();
  
  // Select demo data based on language
  const DEMO_DATA = language === "el" ? DEMO_DATA_EL : DEMO_DATA_EN;
  
  const [step, setStep] = useState<AnimationStep>("idle");
  const [cursorPos, setCursorPos] = useState(POSITIONS.idle);
  const [city, setCity] = useState("");
  const [region, setRegion] = useState("");
  const [guestReview, setGuestReview] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isClicking, setIsClicking] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showReplyTooltip, setShowReplyTooltip] = useState(false);
  const [showDisputeTooltip, setShowDisputeTooltip] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Inform parent (for mobile alignment) when results are shown/hidden
  useEffect(() => {
    if (onResultsVisibilityChange) {
      onResultsVisibilityChange(showResults);
    }
  }, [showResults, onResultsVisibilityChange]);

  // Update field values when language changes (translate on switch)
  useEffect(() => {
    if (city) setCity(DEMO_DATA.city);
    if (region) setRegion(DEMO_DATA.region);
    if (guestReview) setGuestReview(DEMO_DATA.guestReview);
  }, [language]);

  // Type text character by character
  const typeText = useCallback((
    text: string, 
    setter: React.Dispatch<React.SetStateAction<string>>,
    onComplete: () => void,
    speed: number = 50
  ) => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setter(text.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        onComplete();
      }
    }, speed);
    return () => clearInterval(interval);
  }, []);

  // Move cursor smoothly
  const moveCursor = useCallback((target: keyof typeof POSITIONS, onComplete: () => void) => {
    setCursorPos(POSITIONS[target]);
    setTimeout(onComplete, 600);
  }, []);

  // Click animation
  const simulateClick = useCallback((onComplete: () => void) => {
    setIsClicking(true);
    setTimeout(() => {
      setIsClicking(false);
      onComplete();
    }, 200);
  }, []);

  // Start animation when isPlaying becomes true
  useEffect(() => {
    if (isPlaying && !hasStarted) {
      const startDelay = setTimeout(() => {
        setHasStarted(true);
        setStep("move-to-review");
      }, 1500);
      return () => clearTimeout(startDelay);
    }
  }, [isPlaying, hasStarted]);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    switch (step) {
      case "move-to-review":
        moveCursor("review", () => setStep("click-review"));
        break;
      
      case "click-review":
        setActiveField("review");
        simulateClick(() => setStep("type-review"));
        break;
      
      case "type-review":
        // Paste animation - show text appearing all at once with a brief delay
        setTimeout(() => {
          setGuestReview(DEMO_DATA.guestReview);
          setTimeout(() => setStep("move-to-city"), 600);
        }, 200);
        break;
      
      case "move-to-city":
        setActiveField(null);
        moveCursor("city", () => setStep("click-city"));
        break;
      
      case "click-city":
        setActiveField("city");
        simulateClick(() => setStep("type-city"));
        break;
      
      case "type-city":
        cleanup = typeText(DEMO_DATA.city, setCity, () => {
          setTimeout(() => setStep("move-to-region"), 300);
        });
        break;
      
      case "move-to-region":
        setActiveField(null);
        moveCursor("region", () => setStep("click-region"));
        break;
      
      case "click-region":
        setActiveField("region");
        simulateClick(() => setStep("fill-region"));
        break;
      
      case "fill-region":
        // Auto-fill region with "Glyfada" instantly
        setTimeout(() => {
          setRegion(DEMO_DATA.region);
          setTimeout(() => setStep("move-to-button"), 500);
        }, 200);
        break;
      
      case "move-to-button":
        setActiveField(null);
        moveCursor("button", () => setStep("click-button"));
        break;
      
      case "click-button":
        simulateClick(() => setStep("show-results"));
        break;
      
      case "show-results":
        setTimeout(() => {
          setShowResults(true);
          // Wait for results to expand, then scroll down
          setTimeout(() => setStep("scroll-down"), 1000);
        }, 300);
        break;
      
      case "scroll-down":
        // Scroll the container down to reveal the results
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTo({
            top: scrollContainerRef.current.scrollHeight,
            behavior: 'smooth'
          });
        }
        // Wait for scroll to complete, then move to copy reply
        setTimeout(() => setStep("move-to-copy-reply"), 800);
        break;
      
      case "move-to-copy-reply":
        moveCursor("copy-reply", () => setStep("click-copy-reply"));
        break;
      
      case "click-copy-reply":
        simulateClick(() => setStep("show-reply-tooltip"));
        break;
      
      case "show-reply-tooltip":
        setShowReplyTooltip(true);
        setTimeout(() => {
          setShowReplyTooltip(false);
          setTimeout(() => setStep("move-to-copy-dispute"), 500);
        }, 1500);
        break;
      
      case "move-to-copy-dispute":
        moveCursor("copy-dispute", () => setStep("click-copy-dispute"));
        break;
      
      case "click-copy-dispute":
        simulateClick(() => setStep("show-dispute-tooltip"));
        break;
      
      case "show-dispute-tooltip":
        setShowDisputeTooltip(true);
        setTimeout(() => {
          setShowDisputeTooltip(false);
          setStep("complete");
        }, 1500);
        break;
      
      case "complete":
        // Reset after delay - no automatic looping, notify parent when done
        // Extended wait time (8s) to give users time to scroll and read results on mobile
        setTimeout(() => {
          setCity("");
          setRegion("");
          setGuestReview("");
          setShowResults(false);
          setActiveField(null);
          setCursorPos(POSITIONS.idle);
          // Reset scroll position
          if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
          }
          setStep("idle");
          setHasStarted(false);
          // Notify parent that animation is complete
          if (onAnimationComplete) {
            onAnimationComplete();
          }
        }, 8000);
        break;
    }

    return cleanup;
  }, [step, moveCursor, simulateClick, typeText, DEMO_DATA, isPlaying]);

  // Get button label based on whether results are shown
  const getButtonLabel = () => {
    if (showResults) {
      return t.hero.mockup.tryNewResponse;
    }
    return language === "el" ? "Δημιουργία Απάντησης" : "Generate Response";
  };

  return (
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
              app.uprevue.com
            </div>
          </div>
        </div>
        
        {/* App Content */}
        <div ref={scrollContainerRef} className="p-6 bg-background space-y-4 relative max-h-[520px] overflow-y-auto overflow-x-hidden">
          {/* Animated Cursor */}
          <div 
            className="absolute z-50 pointer-events-none transition-all duration-500 ease-out"
            style={{ 
              left: `${cursorPos.x}%`, 
              top: `${cursorPos.y}%`,
              transform: `translate(-50%, -50%) ${isClicking ? 'scale(0.8)' : 'scale(1)'}`,
            }}
          >
            <MousePointer2 
              className={`h-6 w-6 text-foreground drop-shadow-lg transition-transform duration-100 ${isClicking ? 'scale-90' : ''}`}
              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
            />
          </div>

          {/* Guest Review Input */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              {t.hero.mockup.guestReviewLabel}
            </label>
            <div className={`bg-muted border rounded-lg p-3 min-h-[80px] transition-all duration-200 ${
              activeField === "review" ? "border-primary ring-2 ring-primary/20" : "border-border"
            }`}>
              <p className="text-sm">
                {guestReview || (
                  <span className="text-muted-foreground">{t.hero.mockup.guestReviewPlaceholder}</span>
                )}
                {activeField === "review" && (
                  <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                )}
              </p>
            </div>
          </div>

          {/* City and Date Row */}
          <div className="grid grid-cols-2 gap-3">
            {/* City Field */}
            <div>
              <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                {t.hero.mockup.cityLabel}
                <Info className="h-3 w-3 text-muted-foreground" />
              </label>
              <div className={`bg-muted border rounded-lg px-3 py-2 transition-all duration-200 ${
                activeField === "city" ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}>
                <span className="text-sm">
                  {city || (
                    <span className="text-muted-foreground">{t.hero.mockup.cityPlaceholder}</span>
                  )}
                  {activeField === "city" && (
                    <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                  )}
                </span>
              </div>
            </div>

            {/* Region Field */}
            <div>
              <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                {t.hero.mockup.regionLabel}
                <Info className="h-3 w-3 text-muted-foreground" />
              </label>
              <div className={`bg-muted border rounded-lg px-3 py-2 transition-all duration-200 ${
                activeField === "region" ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}>
                <span className="text-sm">
                  {region || (
                    <span className="text-muted-foreground">{t.hero.mockup.regionPlaceholder}</span>
                  )}
                  {activeField === "region" && (
                    <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          {(() => {
            const isFormComplete = guestReview && city && region;
            return (
              <Button 
                className={`w-full transition-all duration-200 ${
                  step === "click-button" ? "scale-95 opacity-90" : ""
                } ${!isFormComplete ? "opacity-60 cursor-not-allowed hover:bg-primary" : ""}`} 
                size="lg"
                tabIndex={-1}
              >
                {getButtonLabel()}
              </Button>
            );
          })()}

          {/* Results Section - smooth expand animation */}
          <div 
            className={`grid transition-all duration-500 ease-out ${
              showResults ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div className="overflow-hidden">
              <div className="space-y-4 pt-2">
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
                    <div className="relative">
                      <button 
                        className={`text-muted-foreground transition-all pointer-events-none ${
                          step === "click-copy-reply" ? "scale-90 text-primary" : ""
                        }`} 
                        disabled 
                        aria-disabled={true} 
                        tabIndex={-1}
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      {/* Copied Tooltip */}
                      {showReplyTooltip && (
                        <div className="absolute -top-8 right-0 bg-foreground text-background text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap animate-fade-in">
                          {language === "el" ? "Αντιγράφηκε!" : "Copied!"}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 my-2">
                    <span className="text-xs text-muted-foreground">{t.hero.mockup.wasHelpful}</span>
                    <ThumbsUp className="h-4 w-4 text-chart-4 pointer-events-none" />
                    <ThumbsDown className="h-4 w-4 text-chart-4 pointer-events-none" />
                  </div>
                  <p className="text-sm text-primary">
                    {DEMO_DATA.suggestedReply}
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
                    <div className="relative">
                      <button 
                        className={`text-muted-foreground transition-all pointer-events-none ${
                          step === "click-copy-dispute" ? "scale-90 text-primary" : ""
                        }`}
                        disabled
                        aria-disabled={true}
                        tabIndex={-1}
                      >
                        <Copy className="h-4 w-4" />
                      </button>
                      {/* Copied Tooltip */}
                      {showDisputeTooltip && (
                        <div className="absolute -top-8 right-0 bg-foreground text-background text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap animate-fade-in">
                          {language === "el" ? "Αντιγράφηκε!" : "Copied!"}
                        </div>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-primary mt-2">
                    {DEMO_DATA.disputeText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute -z-10 -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -z-10 -bottom-4 -left-4 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
    </div>
  );
};

export default HeroMockupDemo;
