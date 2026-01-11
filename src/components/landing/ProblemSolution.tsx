import { useLanguage } from "@/i18n/LanguageContext";

const ProblemSolution = () => {
  const { t } = useLanguage();
  return (
    <>
      {/* The Problem */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t.problemSolution.problemTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.problemSolution.problemIntro}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6 md:gap-8 mb-12">
              {t.problemSolution.problemItems.map((item: string, index: number) => (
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
                {t.problemSolution.genericAiHeading}
              </p>
              <p className="text-muted-foreground mb-4">
                {t.problemSolution.genericAiText}
              </p>
              <p className="text-lg font-semibold text-primary">
                {t.problemSolution.genericAiPunch}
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
              {t.problemSolution.solutionTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              {t.problemSolution.solutionIntro}
            </p>
            <p className="text-muted-foreground mb-6">
              {t.problemSolution.solutionTagline1}
            </p>
            <p className="text-xl md:text-2xl font-semibold text-foreground max-w-2xl mx-auto">
              {t.problemSolution.solutionTagline2}
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProblemSolution;
