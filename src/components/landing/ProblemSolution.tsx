import { AlertTriangle, CheckCircle } from "lucide-react";

const ProblemSolution = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 md:space-y-12">
        {/* The Problem */}
        <div className="bg-destructive/5 border border-destructive/20 rounded-2xl p-8 md:p-10 animate-fade-in-up">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              The Problem
            </h2>
          </div>
          
          <p className="text-lg font-medium text-foreground mb-6">
            Every host knows the feeling:
          </p>
          
          <ul className="space-y-3 mb-8">
            <li className="flex items-start gap-3 text-muted-foreground">
              <span className="text-destructive mt-1">•</span>
              <span>A guest leaves an unfair review</span>
            </li>
            <li className="flex items-start gap-3 text-muted-foreground">
              <span className="text-destructive mt-1">•</span>
              <span>You spend 20–40 minutes crafting a safe reply</span>
            </li>
            <li className="flex items-start gap-3 text-muted-foreground">
              <span className="text-destructive mt-1">•</span>
              <span>You worry if your tone sounds defensive or apologetic</span>
            </li>
            <li className="flex items-start gap-3 text-muted-foreground">
              <span className="text-destructive mt-1">•</span>
              <span>You wonder whether you should dispute it</span>
            </li>
          </ul>
          
          <div className="border-t border-destructive/20 pt-6">
            <p className="text-foreground font-medium mb-3">
              And generic AI tools?
            </p>
            <p className="text-muted-foreground mb-4">
              They often make things worse — apologizing unnecessarily, accepting blame, or using risky language.
            </p>
            <p className="text-foreground font-semibold text-lg">
              You shouldn't have to gamble with your reputation.
            </p>
          </div>
        </div>

        {/* The Solution */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-10 animate-fade-in-up animation-delay-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">
              The Solution
            </h2>
          </div>
          
          <p className="text-lg md:text-xl text-foreground font-medium mb-4">
            UpRevue is the first AI built specifically for Airbnb hosts.
          </p>
          
          <p className="text-muted-foreground mb-6">
            Not a chatbot. Not a generic assistant.
          </p>
          
          <p className="text-foreground font-semibold text-lg md:text-xl">
            A precision tool designed to protect your listing, your tone, and your reputation.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
