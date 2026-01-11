const ProblemSolution = () => {
  return (
    <>
      {/* The Problem */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Problem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every host knows the feeling
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-12">
              {[
                "A guest leaves an unfair review",
                "You spend 20–40 minutes crafting a safe reply",
                "You worry if your tone sounds defensive or apologetic",
                "You wonder whether you should dispute it",
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-card rounded-xl p-6 border border-border animate-fade-in-up animation-delay-${(index + 1) * 100}`}
                >
                  <p className="text-foreground">{item}</p>
                </div>
              ))}
            </div>

            <div className="text-center animate-fade-in-up animation-delay-500">
              <p className="text-lg font-medium text-foreground mb-2">
                And generic AI tools?
              </p>
              <p className="text-muted-foreground mb-4">
                They often make things worse — apologizing unnecessarily, accepting blame, or using risky language.
              </p>
              <p className="text-lg font-semibold text-primary">
                You shouldn't have to gamble with your reputation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              The Solution
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              UpRevue is the first AI built specifically for Airbnb hosts.
            </p>
            <p className="text-muted-foreground mb-6">
              Not a chatbot. Not a generic assistant.
            </p>
            <p className="text-xl md:text-2xl font-semibold text-foreground max-w-2xl mx-auto">
              A precision tool designed to protect your listing, your tone, and your reputation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProblemSolution;
