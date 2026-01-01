import { Shield, Clock, MessageSquare, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Reputation Protection",
    description:
      "Every reply is crafted to protect your host rating and avoid escalation. No defensive language, no risky phrases.",
  },
  {
    icon: Clock,
    title: "Save Hours Weekly",
    description:
      "Generate professional responses in seconds instead of spending 20+ minutes crafting the perfect reply.",
  },
  {
    icon: MessageSquare,
    title: "Safe, Professional Tone",
    description:
      "Emotionally neutral, legally safe responses that acknowledge concerns without admitting fault.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Intelligence",
    description:
      "Trained on thousands of successful host responses to understand what works and what doesn't.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Respond with Confidence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            GuestSense handles the hard part so you can focus on what matters
            most—being a great host.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`bg-card rounded-xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 animate-fade-in-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
