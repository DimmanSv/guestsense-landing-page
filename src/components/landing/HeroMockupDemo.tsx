import { useState, useEffect, useCallback } from "react";
import { Calendar, Copy, ThumbsUp, ThumbsDown, Info, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

// Demo content - language-specific
const DEMO_DATA_EN = {
  streetAddress: "Glyfada",
  city: "Athens",
  guestReview: "I didn't like the area, it was noisy, so I'm giving the host a low rating.",
  date: "04-01-2026",
  suggestedReply: "Thank you for sharing your thoughts about your stay. Glyfada is a lively suburb of Athens, which can lead to some local noise during busy times. The area's vibrant character is appreciated by many guests, but we understand preferences may vary. Please reach out directly if there's anything more we can do to improve for future visitors.",
  disputeText: "This guest's low rating is based on neighborhood noise, which is outside the host's control, and we respectfully request Airbnb's review for potential removal."
};

const DEMO_DATA_EL = {
  streetAddress: "Glyfada",
  city: "Athens",
  guestReview: "Δεν μου άρεσε η περιοχή, είχε θόρυβο, γι' αυτό δίνω χαμηλή βαθμολογία στον οικοδεσπότη.",
  date: "04-01-2026",
  suggestedReply: "Ευχαριστούμε που μοιραστήκατε τις σκέψεις σας για τη διαμονή σας. Η Γλυφάδα είναι ένα ζωντανό προάστιο της Αθήνας, που μπορεί να έχει τοπικό θόρυβο σε ώρες αιχμής. Ο ζωντανός χαρακτήρας της περιοχής εκτιμάται από πολλούς επισκέπτες, αλλά κατανοούμε ότι οι προτιμήσεις διαφέρουν.",
  disputeText: "Η χαμηλή βαθμολογία αυτού του επισκέπτη βασίζεται στον θόρυβο της γειτονιάς, ο οποίος είναι εκτός ελέγχου του οικοδεσπότη, και ζητάμε ευγενικά την αξιολόγηση της Airbnb για πιθανή αφαίρεση."
};

type AnimationStep = 
  | "idle"
  | "move-to-address"
  | "click-address"
  | "type-address"
  | "move-to-city"
  | "click-city"
  | "type-city"
  | "move-to-review"
  | "click-review"
  | "type-review"
  | "move-to-date"
  | "click-date"
  | "select-date"
  | "move-to-button"
  | "click-button"
  | "show-results"
  | "complete";

// Field positions (relative percentages within the mockup) - adjusted for better cursor alignment
const POSITIONS = {
  "address": { x: 25, y: 22 },
  "city": { x: 75, y: 22 },
  "review": { x: 50, y: 42 },
  "date": { x: 50, y: 60 },
  "button": { x: 50, y: 75 },
  "idle": { x: 85, y: 5 }
};

const HeroMockupDemo = () => {
  const { t, language } = useLanguage();
  
  // Select demo data based on language
  const DEMO_DATA = language === "el" ? DEMO_DATA_EL : DEMO_DATA_EN;
  
  const [step, setStep] = useState<AnimationStep>("idle");
  const [cursorPos, setCursorPos] = useState(POSITIONS.idle);
  const [streetAddress, setStreetAddress] = useState("");
  const [city, setCity] = useState("");
  const [guestReview, setGuestReview] = useState("");
  const [dateValue, setDateValue] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);
  const [isClicking, setIsClicking] = useState(false);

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

  // Main animation sequence
  useEffect(() => {
    const startDelay = setTimeout(() => {
      setStep("move-to-address");
    }, 1500);

    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    switch (step) {
      case "move-to-address":
        moveCursor("address", () => setStep("click-address"));
        break;
      
      case "click-address":
        setActiveField("address");
        simulateClick(() => setStep("type-address"));
        break;
      
      case "type-address":
        cleanup = typeText(DEMO_DATA.streetAddress, setStreetAddress, () => {
          setTimeout(() => setStep("move-to-city"), 300);
        });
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
          setTimeout(() => setStep("move-to-review"), 300);
        });
        break;
      
      case "move-to-review":
        setActiveField(null);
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
          setTimeout(() => setStep("move-to-date"), 600);
        }, 200);
        break;
      
      case "move-to-date":
        setActiveField(null);
        moveCursor("date", () => setStep("click-date"));
        break;
      
      case "click-date":
        setActiveField("date");
        simulateClick(() => setStep("select-date"));
        break;
      
      case "select-date":
        setTimeout(() => {
          setDateValue(DEMO_DATA.date);
          setTimeout(() => setStep("move-to-button"), 500);
        }, 400);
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
          setStep("complete");
        }, 300);
        break;
      
      case "complete":
        // Reset after delay to loop the animation
        setTimeout(() => {
          setStreetAddress("");
          setCity("");
          setGuestReview("");
          setDateValue("");
          setShowResults(false);
          setActiveField(null);
          setCursorPos(POSITIONS.idle);
          setStep("idle");
          setTimeout(() => setStep("move-to-address"), 2000);
        }, 8000);
        break;
    }

    return cleanup;
  }, [step, moveCursor, simulateClick, typeText]);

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
        <div className="p-6 bg-background space-y-5 relative overflow-hidden">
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

          {/* Listing Location */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              {t.hero.mockup.listingLocationLabel}
            </label>
            <div className="grid grid-cols-2 gap-3">
              {/* Street Address Field */}
              <div>
                <label className="text-xs font-medium text-foreground mb-1 flex items-center gap-1">
                  {t.hero.mockup.streetAddressLabel}
                  <Info className="h-3 w-3 text-muted-foreground" />
                </label>
                <div className={`bg-muted border rounded-lg px-3 py-2 transition-all duration-200 ${
                  activeField === "address" ? "border-primary ring-2 ring-primary/20" : "border-border"
                }`}>
                  <span className="text-sm">
                    {streetAddress || (
                      <span className="text-muted-foreground">{t.hero.mockup.streetAddressPlaceholder}</span>
                    )}
                    {activeField === "address" && (
                      <span className="inline-block w-0.5 h-4 bg-primary ml-0.5 animate-pulse" />
                    )}
                  </span>
                </div>
              </div>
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
            </div>
          </div>

          {/* Guest Review Input */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              {t.hero.mockup.guestReviewLabel}
            </label>
            <div className={`bg-muted border rounded-lg p-3 min-h-[100px] transition-all duration-200 ${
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

          {/* Date of Stay Input */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 flex items-center gap-1">
              {t.hero.mockup.dateOfStayLabel}
              <Info className="h-3.5 w-3.5 text-muted-foreground" />
            </label>
            <div className={`bg-muted border rounded-lg px-3 py-2.5 flex items-center justify-between transition-all duration-200 ${
              activeField === "date" ? "border-primary ring-2 ring-primary/20" : "border-border"
            }`}>
              <span className={`text-sm ${dateValue ? "text-foreground" : "text-muted-foreground"}`}>
                {dateValue || "DD-MM-YYYY"}
              </span>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {/* Submit Button */}
          <Button 
            className={`w-full transition-all duration-200 ${
              step === "click-button" ? "scale-95 opacity-90" : ""
            }`} 
            size="lg"
          >
            {t.hero.mockup.tryNewResponse}
          </Button>

          {/* Results Section - only takes space when visible */}
          {showResults && (
          <div className="space-y-4 animate-fade-in">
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
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <Copy className="h-4 w-4" />
                </button>
              </div>
              <p className="text-sm text-primary mt-2">
                {DEMO_DATA.disputeText}
              </p>
            </div>
          </div>
          )}
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute -z-10 -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute -z-10 -bottom-4 -left-4 w-48 h-48 bg-primary/5 rounded-full blur-2xl"></div>
    </div>
  );
};

export default HeroMockupDemo;
