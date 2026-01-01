import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Respond to Guest Reviews with{" "}
              <span className="text-primary">Confidence</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl">
              AI-powered replies that protect your reputation, save time, and
              keep your responses calm, professional, and legally safe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="group">
                <a href="https://app.guestsense.net">
                  Start Writing Better Replies
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="#how-it-works">See How It Works</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Trusted by 2,500+ Airbnb hosts worldwide
            </p>
          </div>

          {/* Right Content - Mockup */}
          <div className="animate-fade-in-up animation-delay-200">
            <div className="relative">
              {/* Browser Mockup */}
              <div className="bg-card rounded-xl shadow-2xl border border-border overflow-hidden">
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
                <div className="p-6 bg-background">
                  <div className="space-y-4">
                    <div className="bg-muted rounded-lg p-4">
                      <p className="text-sm font-medium text-foreground mb-2">
                        Guest Review:
                      </p>
                      <p className="text-sm text-muted-foreground">
                        "The place was okay but check-in was confusing and we
                        waited 30 minutes..."
                      </p>
                    </div>
                    <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
                      <p className="text-sm font-medium text-foreground mb-2">
                        AI-Generated Reply:
                      </p>
                      <p className="text-sm text-muted-foreground">
                        "Thank you for your feedback. We sincerely apologize
                        for the inconvenience during check-in. We've updated
                        our arrival instructions to ensure a smoother
                        experience for future guests..."
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-9 bg-primary rounded-md flex-1 flex items-center justify-center text-primary-foreground text-sm font-medium">
                        Copy Reply
                      </div>
                      <div className="h-9 bg-muted rounded-md px-4 flex items-center text-sm text-muted-foreground">
                        Regenerate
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
