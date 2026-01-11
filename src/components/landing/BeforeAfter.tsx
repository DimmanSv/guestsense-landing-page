import { useLanguage } from "@/i18n/LanguageContext";
import { X, Check } from "lucide-react";

const BeforeAfter = () => {
  const { language } = useLanguage();

  const content = {
    en: {
      title: "Before / After",
      subtitle: "The Sales Moment",
      without: {
        title: "Without UpRevue",
        items: [
          "You paste the review into a common generic AI tool.",
          "It apologizes.",
          "It accepts blame.",
          "It offers vague reassurance.",
          "It misses the unfair parts.",
          "Your reputation takes a hit.",
        ],
      },
      with: {
        title: "With UpRevue",
        intro: "You paste the same review.",
        youGet: "You get:",
        items: [
          "A calm, neutral reply",
          "A factual explanation that avoids validating exaggerations",
          "Evidence tailored to Greek regions",
          "A dispute message ready for Airbnb",
        ],
        conclusion: 'This is what "host-safe" actually means.',
      },
    },
    el: {
      title: "Πριν / Μετά",
      subtitle: "Η Στιγμή της Αλήθειας",
      without: {
        title: "Χωρίς UpRevue",
        items: [
          "Επικολλάς την κριτική σε ένα γενικό εργαλείο AI.",
          "Ζητάει συγγνώμη.",
          "Αποδέχεται ευθύνες.",
          "Προσφέρει αόριστες διαβεβαιώσεις.",
          "Χάνει τα άδικα σημεία.",
          "Η φήμη σου πλήττεται.",
        ],
      },
      with: {
        title: "Με UpRevue",
        intro: "Επικολλάς την ίδια κριτική.",
        youGet: "Παίρνεις:",
        items: [
          "Μια ήρεμη, ουδέτερη απάντηση",
          "Μια πραγματολογική εξήγηση χωρίς επιβεβαίωση υπερβολών",
          "Στοιχεία προσαρμοσμένα στις ελληνικές περιοχές",
          "Ένα κείμενο προσφυγής έτοιμο για το Airbnb",
        ],
        conclusion: 'Αυτό σημαίνει πραγματικά "ασφαλές για hosts".',
      },
    },
  };

  const t = content[language];

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            {t.title}
          </h2>
          <p className="text-lg text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-5xl mx-auto">
          {/* Without UpRevue Card */}
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-destructive/60" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
                <X className="w-5 h-5 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {t.without.title}
              </h3>
            </div>
            <ul className="space-y-3">
              {t.without.items.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* With UpRevue Card */}
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                {t.with.title}
              </h3>
            </div>
            <div className="space-y-4">
              <p className="text-muted-foreground">{t.with.intro}</p>
              <p className="text-foreground font-medium">{t.with.youGet}</p>
              <ul className="space-y-3">
                {t.with.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-foreground font-medium pt-2 border-t border-border mt-4">
                {t.with.conclusion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
