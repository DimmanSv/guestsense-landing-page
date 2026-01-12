import { useLanguage } from "@/i18n/LanguageContext";
import { useEffect, useRef } from "react";
import { X, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { appUrlForLanguage } from "@/lib/utils";

const BeforeAfter = () => {
  const { language } = useLanguage();
  const leftListRef = useRef<HTMLUListElement | null>(null);
  const rightListRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const alignHeights = () => {
      const leftItems = leftListRef.current?.querySelectorAll<HTMLLIElement>('li[data-bullet="true"]');
      const rightItems = rightListRef.current?.querySelectorAll<HTMLLIElement>('li[data-bullet="true"]');
      if (!leftItems || !rightItems) return;

      // Reset heights first
      leftItems.forEach((el) => (el.style.minHeight = ""));
      rightItems.forEach((el) => (el.style.minHeight = ""));

      const count = Math.min(leftItems.length, rightItems.length);
      for (let i = 0; i < count; i++) {
        const leftHeight = leftItems[i].getBoundingClientRect().height;
        const rightHeight = rightItems[i].getBoundingClientRect().height;
        const maxHeight = Math.max(leftHeight, rightHeight);
        leftItems[i].style.minHeight = `${maxHeight}px`;
        rightItems[i].style.minHeight = `${maxHeight}px`;
      }
    };

    // Small delay to ensure rendering is complete
    const timeoutId = setTimeout(alignHeights, 50);

    const ro = new ResizeObserver(() => alignHeights());
    if (leftListRef.current) ro.observe(leftListRef.current);
    if (rightListRef.current) ro.observe(rightListRef.current);
    window.addEventListener('resize', alignHeights);

    return () => {
      clearTimeout(timeoutId);
      ro.disconnect();
      window.removeEventListener('resize', alignHeights);
    };
  }, [language]);

  const content = {
    en: {
      title: "UpRevue vs Generic AI Tool",
      without: {
        title: "Without UpRevue",
        intro: "You paste the review into a generic AI tool",
        whatHappens: "What happens:",
        items: [
          "You have to reprompt, clarify, and tweak to get a safe reply",
          "You only get dispute help if you already know how to ask for it",
          "You spend time managing AI instead of just handling the review",
          "It may over-apologize or accept blame, even when parts of the review are unfair",
          "Unfair points end up mixed into the reply instead of being leveraged as clear, host‑safe evidence",
          "It's inconsistent — tone may be defensive, overly apologetic, or emotionally off",
          "Replies are often long and diffuse, making them hard to read and understand",
        ],
      },
      with: {
        title: "With UpRevue",
        intro: "You paste the same review into UpRevue",
        youGet: "You get:",
        items: [
          "You get a ready, safe reply with zero prompting or edits",
          "If the review is unfair, it creates an appeal text which you can use when you request Airbnb for potential removal of that review",
          "You save time — UpRevue handles the entire review workflow for you",
          "Replies remain neutral, steady, and reputation-safe by design",
          "It's designed to weave unfair points into the reply in a persuasive, structured, friendly way — and also present them separately as a distinct evidence section",
          "Tone is consistent — always calm and emotionally calibrated for hosts",
          "Replies are concise, easy to read, and right‑sized — they don't tire the reader yet still provide all the necessary information",
        ],
      },
      cta: "Try it now — it's free",
      ctaSubtext: "No credit card required",
    },
    el: {
      title: "UpRevue vs Γενικό AI Εργαλείο",
      without: {
        title: "Χωρίς UpRevue",
        intro: "Επικολλάς την κριτική σε ένα γενικό εργαλείο AI",
        whatHappens: "Τι συμβαίνει",
        items: [
          "Πρέπει να ξαναπροτρέψεις, να διευκρινίσεις και να διορθώσεις για να πάρεις ασφαλή απάντηση",
          "Λαμβάνεις βοήθεια για ένσταση μόνο αν ήδη ξέρεις πώς να τη ζητήσεις",
          "Χάνεις χρόνο διαχειριζόμενος το AI αντί να χειριστείς την κριτική",
          "Μπορεί να υπεραπολογηθεί ή να αποδεχθεί ευθύνη, ακόμη κι όταν μέρη της κριτικής είναι άδικα",
          "Τα σημεία αδικίας της κριτικής αναμειγνύονται στην απάντηση χωρίς να αξιοποιούνται στο μέγιστο για την ασφάλεια του οικοδεσπότη",
          "Είναι ασυνεπές — ο τόνος μπορεί να είναι αμυντικός, υπερβολικά απολογητικός ή συναισθηματικά άστοχος",
          "Οι απαντήσεις είναι συχνά μακροσκελείς και διάχυτες, καθιστώντας δύσκολη την ανάγνωση και την κατανόηση",
        ],
      },
      with: {
        title: "Με UpRevue",
        intro: "Επικολλάς την ίδια κριτική στο UpRevue",
        youGet: "Τι Παίρνεις:",
        items: [
          "Παίρνεις έτοιμη, ασφαλή απάντηση χωρίς προτροπές ή διορθώσεις",
          "Αν η κριτική είναι άδικη, δημιουργείται κείμενο ένστασης που μπορείς να χρησιμοποιήσεις όταν ζητήσεις από το Airbnb την πιθανή αφαίρεση αυτής της κριτικής",
          "Εξοικονομείς χρόνο — το UpRevue αναλαμβάνει όλη τη ροή εργασίας της κριτικής για σένα",
          "Οι απαντήσεις παραμένουν ουδέτερες, σταθερές και ασφαλείς για τη φήμη από σχεδιασμό εξ'ορισμού",
          "Ειναι σχεδιασμένο ειδικά να ενσωματώνει στην απάντηση τα άδικα σημεία με πειστικό, δομημένο και φιλικό τρόπο. Επίσης παρουσιάζει και ξεχωριστά τα άδικα σημεία ως ξεχωριστή ενότητα τεκμηρίων.",
          "Ο τόνος είναι συνεπής- πάντα ήρεμος και συναισθηματικά προσαρμοσμένος για οικοδεσπότες",
          "Οι απαντήσεις είναι συνοπτικές, ευανάγνωστες και με σωστό μέγεθος χωρίς να κουράζουν αλλα ταυτόχρονα παρέχουν όλες τις απαραίτητες πληροφορίες",
        ],
      },
      cta: "Δοκίμασέ το τώρα — είναι δωρεάν",
      ctaSubtext: "Δεν απαιτείται πιστωτική κάρτα",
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
            <div className="space-y-4">
              <p className="text-muted-foreground">{t.without.intro}</p>
              <p className="text-foreground font-medium">{t.without.whatHappens}</p>
              <ul ref={leftListRef} className="space-y-3">
                {t.without.items.map((item, index) => (
                  <li
                    key={index}
                    data-bullet="true"
                    className="flex items-start gap-3"
                  >
                    <X className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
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
              <ul ref={rightListRef} className="space-y-3">
                {t.with.items.map((item, index) => (
                  <li
                    key={index}
                    data-bullet="true"
                    className="flex items-start gap-3"
                  >
                    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center">
          <Button
            asChild
            size="lg"
            className="group px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <a href={appUrlForLanguage(language)} target="_blank" rel="noopener noreferrer">
              {t.cta}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <p className="mt-3 text-sm text-muted-foreground">{t.ctaSubtext}</p>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
