export type Language = "en" | "el";

export const translations = {
  en: {
    // Header
    nav: {
      features: "Features",
      howItWorks: "How It Works",
      faq: "FAQ",
      getStarted: "Get Started",
    },
    // Hero
    hero: {
      title: "Struggling with your Airbnb reviews?",
      titleHighlight: "Reply smart and boost your reputation now!",
      subtitle: "Smart, professional, and fair AI‑generated responses that save you time and help you handle even the most difficult or unfair reviews — without stress and without a defensive tone.",
      supporting: "UpRevue understands local context, detects unfairness, maintains a consistent tone, and replies in the guest's language to strengthen your reputation.",
      availabilityBadge: "🇬🇷 Currently trained only for Greece",
      cta: "Try it now",
      secondaryCta: "See How It Works",
      trusted: "Free for now",
      mockup: {
        listingLocationLabel: "Your Listing Location",
        streetAddressLabel: "Street Address",
        streetAddressPlaceholder: "Glyfada",
        cityLabel: "City",
        cityPlaceholder: "Add city here",
        guestReviewLabel: "Guest Review",
        guestReviewPlaceholder: "Paste the Airbnb review here",
        regionLabel: "Region",
        regionPlaceholder: "Add region here",
        tryNewResponse: "Try New Response",
        suggestedReplyTitle: "Suggested Reply",
        suggestedReplySubtitle: "Post this response publicly on Airbnb",
        wasHelpful: "Was this reply helpful?",
        suggestedReplyText: "Thank you for sharing your thoughts about your stay. Glyfada is a lively suburb of Athens, which can lead to some local noise during busy times. The area's vibrant character is appreciated by many guests, but we understand preferences may vary. Please reach out directly if there's anything more we can do to improve for future visitors.",
        disputeTitle: "Dispute Text",
        disputeSubtitle: "Use this if you need to dispute the review with Airbnb",
        disputeText: "This guest's low rating is based on neighborhood noise, which is outside the host's control, and we respectfully request Airbnb's review for potential removal.",
      },
    },
    // Features
    features: {
      title: "Everything You Need to Respond with Confidence",
      subtitle: "UpRevue handles the hard part so you can focus on what matters most—being a great host.",
      items: [
        {
          title: "Reputation Protection",
          description: "Calm, structured, dispute‑ready phrasing you can confidently submit to Airbnb for review‑removal requests — especially when dealing with unfair or inaccurate reviews.",
        },
        {
          title: "Save Hours Weekly",
          description: "Generate professional responses in seconds instead of spending 20+ minutes crafting the perfect reply.",
        },
        {
          title: "Safe, Professional Tone",
          description: "Emotionally neutral, legally safe responses that acknowledge concerns without admitting fault.",
        },
        {
          title: "AI-Powered Intelligence",
          description: "Trained on thousands of successful host responses to understand what works and what doesn't.",
        },
      ],
    },
    // How It Works
    howItWorks: {
      title: "How It Works",
      subtitle: "Three simple steps to craft the perfect response to any guest review.",
      steps: [
        {
          title: "Paste the Review",
          description: "Copy the guest review from Airbnb and paste it into UpRevue. That's all we need to get started.",
        },
        {
          title: "AI Generates Your Reply",
          description: "Our AI analyzes the review and creates a calm, professional response that protects your reputation.",
        },
        {
          title: "Review & Post",
          description: "Copy your generated reply, make any personal tweaks, and post it to Airbnb. Done in under a minute.",
        },
      ],
    },
    // Testimonials
    testimonials: {
      title: "Trusted by Hosts",
      subtitle: "See what other hosts are saying about UpRevue.",
      items: [
        {
          quote: "It helped me respond more calmly to a difficult comment.",
          author: "Nikos K.",
          location: "Athens",
        },
        {
          quote: "Simple and quick. It saves me time on every response.",
          author: "Maria P.",
          location: "Thessaloniki",
        },
        {
          quote: "I found the suggestions helpful for keeping a professional tone.",
          author: "Giorgos D.",
          location: "Heraklion",
        },
      ],
    },
    // FAQ
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about UpRevue.",
      items: [
        {
          question: "How does UpRevue generate replies?",
          answer: "UpRevue uses advanced AI trained specifically on hospitality communication. It analyzes the guest's review, identifies key concerns, and generates a response that's professional, empathetic, and reputation-safe.",
        },
        {
          question: "Are the AI-generated replies safe to post?",
          answer: "Yes. Our AI is specifically designed to avoid language that could be seen as defensive, admitting fault, or legally risky. Every reply is crafted to acknowledge guest concerns professionally while protecting your position as a host.",
        },
        {
          question: "Can I edit the replies before posting?",
          answer: "Absolutely. UpRevue gives you a starting point—a well-crafted professional response. You can copy it, customize it with personal touches, and make it your own before posting.",
        },
        {
          question: "Does UpRevue work for other platforms besides Airbnb?",
          answer: "While UpRevue is optimized for Airbnb hosts, the replies work great for VRBO, Booking.com, and other short-term rental platforms.",
        },
        {
          question: "Is my data secure?",
          answer: "Guest reviews are processed securely and are never stored unless the user interacts with them. If the user clicks 'Like' or flags a review as unfair, we store that review in the database to support quality, accuracy and analytics. Data is never shared with third parties.",
        },
        {
          question: "Which countries is the model trained for?",
          answer: "The UpRevue model is currently trained only for Greece, so it understands the tone, patterns, and nuances of Greek guest reviews with high accuracy. The service works globally, but the optimization is focused on Greece for now.",
        },
      ],
    },
    // CTA
    cta: {
      title: "Ready to Respond with Confidence?",
      subtitle: "Join hosts who save time and protect their reputation with UpRevue. Free for now.",
      button: "Get Started Free",
    },
    // Why Host-Trained Section
    hostVsGeneric: {
      title: "Why UpRevue outperforms generic AI tools",
      subtitle: "Purpose‑built for hosting: context‑aware, calm, and platform‑safe.",
      points: [
        {
          title: "Trained for Host Context",
          description:
            "Understands listings, house rules, local nuance, and guest expectations to stay relevant and precise.",
        },
        {
          title: "Risk‑Aware Language",
          description:
            "Avoids escalatory or legally risky phrasing while acknowledging concerns professionally.",
        },
        {
          title: "Calm & Fair Replies",
          description:
            "Balanced tone that de‑escalates, maintains neutrality, and protects your reputation.",
        },
        {
          title: "Airbnb‑Style Insight",
          description:
            "Understands typical guest behavior and platform norms to keep responses aligned with expectations.",
        },
      ],
      table: {
        genericHeader: "Generic AI Tools",
        hostHeader: "UpRevue",
        rows: [
          {
            label: "Tone Safety",
            generic: "Can sound defensive or overly apologetic.",
            host: "Neutral, composed, and de‑escalatory by design.",
          },
          {
            label: "Fairness",
            generic: "Inconsistent; may over‑compensate or assign blame.",
            host: "Balanced; acknowledges concerns without blame; protects reputation.",
          },
          {
            label: "Platform Rules",
            generic: "Not optimized for hosting platform guidelines.",
            host: "Aligns with platform policies and review etiquette.",
          },
          {
            label: "Reply Length",
            generic: "Often verbose and unfocused.",
            host: "Crisp, scannable, and right‑sized for reviews.",
          },
          {
            label: "Emotional Calibration",
            generic: "Variable; may over‑empathize or under‑react.",
            host: "Steady, professional, and emotionally neutral.",
          },
        ],
      },
      cta: {
        text: "UpRevue isn’t just smarter — it’s safer.",
        button: "Try it now",
      },
      trustSignal: "Trained on thousands of real host scenarios",
    },
    // Footer
    footer: {
      tagline: "Smart Replies - Strong Reputation",
      product: "Product",
      legal: "Legal",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      copyright: "UpRevue. All rights reserved.",
    },
    // Privacy Policy Page
    privacyPage: {
      title: "Privacy Policy",
      paragraphs: [
        "This Privacy Policy describes how we handle your information. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
        "We collect information you provide directly and data generated through your use of the service. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "We use your information to provide and improve the service, communicate with you, and ensure security. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "We may share information as required by law or to protect our rights. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        "By using the service, you agree to this Privacy Policy. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      ],
      back: "← Back to Home",
    },
    // Terms of Service Page
    termsPage: {
      title: "Terms of Service",
      paragraphs: [
        "These Terms of Service govern your use of the website and services. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam.",
        "By accessing or using the service, you agree to be bound by these terms. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        "You agree not to misuse the service and to comply with all applicable laws. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        "We may modify these terms at any time with notice. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        "Your continued use of the service constitutes acceptance of any changes. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      ],
      back: "← Back to Home",
    },
  },
  el: {
    // Header
    nav: {
      features: "Χαρακτηριστικά",
      howItWorks: "Πώς Λειτουργεί",
      faq: "Συχνές Ερωτήσεις",
      getStarted: "Ξεκίνα",
    },
    // Hero
    hero: {
      title: "Αγχώνεσαι με τις κριτικές στο Airbnb σου;",
      titleHighlight: "Απάντησε έξυπνα και ενίσχυσε τη φήμη σου τώρα!",
      subtitle: "Έξυπνες, επαγγελματικές και δίκαιες απαντήσεις με τεχνητή νοημοσύνη που εξοικονομούν χρόνο και σε βοηθούν να διαχειριστείς ακόμη και τις πιο δύσκολες ή άδικες κριτικές — χωρίς άγχος και χωρίς αμυντικό τόνο.",
      supporting: "Το UpRevue καταλαβαίνει τοπικό context, εντοπίζει αδικίες, διατηρεί σταθερό ύφος και απαντά με φυσικότητα στη γλώσσα του επισκέπτη.",
        availabilityBadge: "🇬🇷 Εκπαιδευμένο μόνο για Ελλάδα για την ώρα",
      cta: "Δοκίμασέ το τώρα",
      secondaryCta: "Δες Πώς Λειτουργεί",
      trusted: "Δωρεάν για τώρα",
      mockup: {
        listingLocationLabel: "Τοποθεσία Καταλύματος",
        streetAddressLabel: "Διεύθυνση",
        streetAddressPlaceholder: "Γλυφάδα",
        cityLabel: "Πόλη",
        cityPlaceholder: "Προσθέστε την πόλη εδώ",
        guestReviewLabel: "Κριτική Επισκέπτη",
        guestReviewPlaceholder: "Επικολλήστε την κριτική του Airbnb εδώ",
        regionLabel: "Περιοχή",
        regionPlaceholder: "Προσθέστε την περιοχή εδώ",
        tryNewResponse: "Δοκίμασε Νέα Απάντηση",
        suggestedReplyTitle: "Προτεινόμενη Απάντηση",
        suggestedReplySubtitle: "Δημοσίευσε αυτή την απάντηση στο Airbnb",
        wasHelpful: "Ήταν χρήσιμη η απάντηση;",
        suggestedReplyText: "Ευχαριστούμε που μοιραστήκατε τις σκέψεις σας για τη διαμονή σας. Η Γλυφάδα είναι ένα ζωντανό προάστιο της Αθήνας, που μπορεί να έχει τοπικό θόρυβο σε ώρες αιχμής. Ο ζωντανός χαρακτήρας της περιοχής εκτιμάται από πολλούς επισκέπτες, αλλά κατανοούμε ότι οι προτιμήσεις διαφέρουν. Επικοινωνήστε μαζί μας αν υπάρχει κάτι περισσότερο που μπορούμε να κάνουμε για μελλοντικούς επισκέπτες.",
        disputeTitle: "Κείμενο Προσφυγής",
        disputeSubtitle: "Χρησιμοποιήστε το αν χρειάζεται να αμφισβητήσετε την κριτική στο Airbnb",
        disputeText: "Η χαμηλή βαθμολογία αυτού του επισκέπτη βασίζεται στον θόρυβο της γειτονιάς, ο οποίος είναι εκτός ελέγχου του οικοδεσπότη, και ζητάμε ευγενικά την αξιολόγηση της Airbnb για πιθανή αφαίρεση.",
      },
    },
    // Features
    features: {
      title: "Όλα Όσα Χρειάζεσαι για Σίγουρες Απαντήσεις",
      subtitle: "Το UpRevue αναλαμβάνει το δύσκολο κομμάτι ώστε να εστιάσεις σε αυτό που μετράει—να είσαι εξαιρετικός οικοδεσπότης.",
      items: [
        {
          title: "Προστασία Φήμης",
          description: "Ήρεμη και δομημένη φρασεολογία, την οποία μπορείς να υποβάλεις με σιγουριά στην Airbnb για αιτήματα αφαίρεσης αξιολογήσεων — ιδιαίτερα όταν αντιμετωπίζεις άδικες ή ανακριβείς κριτικές.",
        },
        {
          title: "Εξοικονόμηση Χρόνου",
          description: "Δημιούργησε επαγγελματικές απαντήσεις σε δευτερόλεπτα αντί να ξοδεύεις 20+ λεπτά.",
        },
        {
          title: "Επαγγελματικός Τόνος",
          description: "Ουδέτερες, ασφαλείς απαντήσεις που αναγνωρίζουν τις ανησυχίες χωρίς να παραδέχονται σφάλμα.",
        },
        {
          title: "Τεχνητή Νοημοσύνη",
          description: "Εκπαιδευμένη σε χιλιάδες επιτυχημένες απαντήσεις για να κατανοεί τι λειτουργεί.",
        },
      ],
    },
    // How It Works
    howItWorks: {
      title: "Πώς Λειτουργεί",
      subtitle: "Τρία απλά βήματα για να δημιουργήσεις την τέλεια απάντηση.",
      steps: [
        {
          title: "Επικόλλησε την Κριτική",
          description: "Αντέγραψε την κριτική του επισκέπτη από το Airbnb και επικόλλησέ την στο UpRevue.",
        },
        {
          title: "Το AI Δημιουργεί την Απάντηση",
          description: "Η τεχνητή νοημοσύνη αναλύει την κριτική και δημιουργεί μια ήρεμη, επαγγελματική απάντηση.",
        },
        {
          title: "Έλεγξε & Δημοσίευσε",
          description: "Αντέγραψε την απάντηση, κάνε τυχόν προσαρμογές και δημοσίευσε. Έτοιμο σε λιγότερο από ένα λεπτό.",
        },
      ],
    },
    // Testimonials
    testimonials: {
      title: "Εμπιστεύονται οι Οικοδεσπότες",
      subtitle: "Δες τι λένε άλλοι οικοδεσπότες για το UpRevue.",
      items: [
        {
          quote: "Με βοήθησε να απαντήσω πιο ήρεμα σε ένα δύσκολο σχόλιο.",
          author: "Νίκος Κ.",
          location: "Αθήνα",
        },
        {
          quote: "Απλό και γρήγορο. Μου εξοικονομεί χρόνο σε κάθε απάντηση.",
          author: "Μαρία Π.",
          location: "Θεσσαλονίκη",
        },
        {
          quote: "Βρήκα τις προτάσεις χρήσιμες για να διατηρήσω επαγγελματικό τόνο.",
          author: "Γιώργος Δ.",
          location: "Ηράκλειο",
        },
      ],
    },
    // FAQ
    faq: {
      title: "Συχνές Ερωτήσεις",
      subtitle: "Όλα όσα πρέπει να ξέρεις για το UpRevue.",
      items: [
        {
          question: "Πώς δημιουργεί απαντήσεις το UpRevue;",
          answer: "Το UpRevue χρησιμοποιεί προηγμένη τεχνητή νοημοσύνη, εξειδικευμένη στην επικοινωνία φιλοξενίας. Αναλύει την κριτική του επισκέπτη, εντοπίζει τα κύρια ζητήματα και δημιουργεί μια επαγγελματική, συμπονετική απάντηση που προστατεύει τη φήμη σου.",
        },
        {
          question: "Είναι ασφαλείς οι απαντήσεις AI;",
          answer: "Ναι. Η τεχνητή νοημοσύνη μας έχει σχεδιαστεί ώστε να αποφεύγει αμυντική γλώσσα, παραδοχή υπαιτιότητας ή νομικά επισφαλείς διατυπώσεις. Κάθε απάντηση αναγνωρίζει τις ανησυχίες του επισκέπτη με επαγγελματισμό, προστατεύοντας τη θέση σου ως οικοδεσπότης.",
        },
        {
          question: "Μπορώ να επεξεργαστώ τις απαντήσεις πριν τη δημοσίευση;",
          answer: "Φυσικά. Το UpRevue σου προσφέρει μια καλοδουλεμένη, επαγγελματική βάση. Μπορείς να την αντιγράψεις και να την προσαρμόσεις με προσωπικές πινελιές πριν τη δημοσίευση.",
        },
        {
          question: "Λειτουργεί το UpRevue και σε άλλες πλατφόρμες;",
          answer: "Αν και το UpRevue είναι βελτιστοποιημένο για το Airbnb, οι απαντήσεις ταιριάζουν εξαιρετικά και σε VRBO, Booking.com και άλλες πλατφόρμες βραχυχρόνιας μίσθωσης.",
        },
        {
          question: "Είναι ασφαλή τα δεδομένα μου;",
          answer: "Οι κριτικές επισκεπτών επεξεργάζονται με ασφάλεια και δεν αποθηκεύονται, εκτός αν αλληλεπιδράσεις μαζί τους. Αν κάνεις «Μου αρέσει» ή επισημάνεις μια κριτική ως άδικη, αποθηκεύουμε την κριτική για σκοπούς ποιότητας, ακρίβειας και αναλυτικών μετρήσεων. Τα δεδομένα δεν κοινοποιούνται ποτέ σε τρίτους.",
        },
        {
          question: "Για ποιες χώρες είναι εκπαιδευμένο το μοντέλο;",
          answer: "Το μοντέλο του UpRevue είναι προς το παρόν εκπαιδευμένο μόνο για την Ελλάδα, ώστε να κατανοεί τον τόνο, τα μοτίβα και τις λεπτές αποχρώσεις των ελληνικών κριτικών με υψηλή ακρίβεια. Η υπηρεσία λειτουργεί παγκοσμίως, όμως η βελτιστοποίηση εστιάζει στην Ελλάδα προς το παρόν.",
        },
      ],
    },
    // CTA
    cta: {
      title: "Έτοιμος/η να Απαντάς με Αυτοπεποίθηση;",
      subtitle: "Γίνε μέλος των οικοδεσποτών που εξοικονομούν χρόνο και προστατεύουν τη φήμη τους. Δωρεάν για τώρα.",
      button: "Ξεκίνα Δωρεάν",
    },
    // Why Host-Trained Section
    hostVsGeneric: {
      title: "Γιατί το UpRevue υπερτερεί σε σχέση με το κοινό AI",
      subtitle: "Σχεδιασμένο για φιλοξενία: με επίγνωση context, ήρεμο και συμβατό με κανόνες πλατφόρμας.",
      points: [
        {
          title: "Εκπαίδευση στο Πλαίσιο Φιλοξενίας",
          description:
            "Κατανοεί καταχωρίσεις, κανόνες σπιτιού, τοπικές ιδιαιτερότητες και προσδοκίες επισκεπτών για σχετικές, ακριβείς απαντήσεις.",
        },
        {
          title: "Γλώσσα με Επίγνωση Ρίσκου",
          description:
            "Αποφεύγει κλιμακωτικές ή νομικά επισφαλείς διατυπώσεις ενώ αναγνωρίζει επαγγελματικά τις ανησυχίες.",
        },
        {
          title: "Ήρεμες & Δίκαιες Απαντήσεις",
          description:
            "Ισορροπημένος τόνος που αποκλιμακώνει, παραμένει ουδέτερος και προστατεύει τη φήμη σου.",
        },
        {
          title: "Κατανόηση Airbnb‑Style Συμπεριφοράς",
          description:
            "Αντιλαμβάνεται τυπικές συμπεριφορές επισκεπτών και νόρμες πλατφόρμας για ευθυγραμμισμένες απαντήσεις.",
        },
      ],
      table: {
        genericHeader: "Κοινά Εργαλεία AI",
        hostHeader: "UpRevue",
        rows: [
          {
            label: "Ασφάλεια Τόνου",
            generic: "Μπορεί να ακούγονται αμυντικά ή υπερβολικά απολογητικά.",
            host: "Ουδέτερο, μετρημένο και αποκλιμακωτικό εξ ορισμού.",
          },
          {
            label: "Δικαιοσύνη",
            generic: "Ασταθής· μπορεί να υπερ‑αντιδρούν ή να αποδίδουν ευθύνη.",
            host: "Ισορροπημένο· αναγνωρίζει χωρίς να αποδίδει ευθύνη και προστατεύει τη φήμη.",
          },
          {
            label: "Κανόνες Πλατφόρμας",
            generic: "Δεν είναι βελτιστοποιημένα για οδηγίες πλατφόρμας φιλοξενίας.",
            host: "Ευθυγραμμίζεται με πολιτικές πλατφόρμας και εθιμοτυπία κριτικών.",
          },
          {
            label: "Μήκος Απάντησης",
            generic: "Συχνά μακροσκελη και διάχυτα.",
            host: "Συνοπτικό, ευανάγνωστο και με σωστό μέγεθος για κριτικές.",
          },
          {
            label: "Συναισθηματική Ρύθμιση",
            generic: "Μεταβλητή· μπορεί να υπερ‑συμπονά ή να υπο‑αντιδρά.",
            host: "Σταθερό, επαγγελματικό και συναισθηματικά ουδέτερο.",
          },
        ],
      },
      cta: {
        text: "Το UpRevue δεν είναι απλώς πιο έξυπνο — είναι πιο ασφαλές.",
        button: "Δοκίμασέ το τώρα",
      },
      trustSignal: "Εκπαιδευμένο σε χιλιάδες πραγματικά σενάρια οικοδεσποτών",
    },
    // Footer
    footer: {
      tagline: "Έξυπνες Απαντήσεις - Ισχυρή Φήμη",
      product: "Προϊόν",
      legal: "Νομικά",
      privacy: "Πολιτική Απορρήτου",
      terms: "Όροι Χρήσης",
      copyright: "UpRevue. Με επιφύλαξη παντός δικαιώματος.",
    },
    // Privacy Policy Page
    privacyPage: {
      title: "Πολιτική Απορρήτου",
      paragraphs: [
        "Η παρούσα Πολιτική Απορρήτου περιγράφει πώς διαχειριζόμαστε τις πληροφορίες σας. Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        "Συλλέγουμε πληροφορίες που παρέχετε άμεσα και δεδομένα που δημιουργούνται μέσω της χρήσης της υπηρεσίας.",
        "Χρησιμοποιούμε τις πληροφορίες σας για την παροχή και βελτίωση της υπηρεσίας, την επικοινωνία μαζί σας και την ασφάλεια.",
        "Ενδέχεται να κοινοποιήσουμε πληροφορίες όταν απαιτείται από τον νόμο ή για την προστασία των δικαιωμάτων μας.",
        "Με τη χρήση της υπηρεσίας, συμφωνείτε με την Πολιτική Απορρήτου.",
      ],
      back: "← Επιστροφή στην Αρχική",
    },
    // Terms of Service Page
    termsPage: {
      title: "Όροι Χρήσης",
      paragraphs: [
        "Οι παρόντες Όροι Χρήσης διέπουν τη χρήση του ιστότοπου και των υπηρεσιών.",
        "Με την πρόσβαση ή χρήση της υπηρεσίας, συμφωνείτε ότι δεσμεύεστε από αυτούς τους όρους.",
        "Συμφωνείτε να μην κάνετε κατάχρηση της υπηρεσίας και να συμμορφώνεστε με όλους τους ισχύοντες νόμους.",
        "Μπορούμε να τροποποιήσουμε τους όρους ανά πάσα στιγμή με ειδοποίηση.",
        "Η συνεχής χρήση της υπηρεσίας συνιστά αποδοχή των αλλαγών.",
      ],
      back: "← Επιστροφή στην Αρχική",
    },
  },
} as const;
