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
    // Cookie Banner
    cookieBanner: {
      text: "We use essential cookies and privacy‑friendly analytics — no tracking or advertising cookies.",
      ok: "OK",
      ariaLabel: "Cookie notice",
    },
    // Privacy Policy Page
    privacyPage: {
      title: "Privacy Policy",
      paragraphs: [
        "Last updated: January 4, 2026",
        "This Privacy Policy explains how UpRevue collects, uses, and protects the limited information processed through the service. By using UpRevue, you agree to the practices described below.",
        "1. Information We Collect",
        "UpRevue is designed to operate with minimal data. We do not collect names, emails, account details, or any personal identifiers.",
        "We only process the following information:",
        "• guest review text",
        "• city of stay",
        "• region of stay",
        "• date of stay",
        "• optional user feedback (Like, Dislike, Unfair flag)",
        "Personal information inside reviews",
        "If a guest review contains personal information, it is treated as user‑provided content. It is:",
        "• processed only to generate the AI response",
        "• not stored long‑term",
        "• not used for training unless you explicitly provide feedback (Like, Dislike, Unfair)",
        "• deletable at any time upon request",
        "2. How We Use This Information",
        "We use the data you provide solely to:",
        "• generate AI‑powered response suggestions",
        "• operate and maintain the service",
        "• improve accuracy and quality when you explicitly provide feedback",
        "• ensure security and prevent misuse",
        "We do not use your data for advertising, profiling, or unrelated purposes.",
        "3. AI Usage and Model Training",
        "UpRevue uses AI to generate suggested responses to guest reviews.",
        "How your data is processed",
        "• Your input text is processed temporarily to generate a response",
        "• The generated output is returned to your device",
        "• Data is not used to train external AI systems",
        "Training based on explicit user feedback",
        "UpRevue uses your data for model improvement only when you choose to provide feedback, such as:",
        "• clicking Like",
        "• clicking Dislike",
        "• flagging a review as Unfair",
        "These actions serve as explicit consent signals allowing us to use the input and output for training.",
        "If you do not provide feedback, your data is not used for training.",
        "4. Regional Optimization",
        "UpRevue is available globally, but the AI model is currently trained and optimized specifically for Greece and designed to understand Greek review patterns. This affects only the quality of the generated responses, not the availability of the service.",
        "5. Legal Basis Under GDPR",
        "We process data under the following lawful bases:",
        "• Performance of a contract — processing the review text is necessary to provide the core functionality of UpRevue (generating AI‑powered response suggestions).",
        "• Legitimate interests — we process minimal technical data (such as anonymized usage patterns and error logs) to maintain, secure, and improve the service.",
        "• Explicit consent — training data is collected only when you explicitly provide feedback (Like, Dislike, Unfair), which constitutes clear affirmative consent.",
        "• Compliance with legal obligations — we retain limited technical logs and respond to data‑subject requests as required by GDPR and other applicable laws.",
        "Because we do not collect personal identifiers, the data we process is typically non‑personal unless the review text itself contains personal information.",
        "6. Sharing of Information",
        "UpRevue does not sell, share, or disclose your data to third parties.",
        "Data is processed only within our own infrastructure to provide the service.",
        "7. Data Security",
        "We implement technical and organizational measures to protect your information, including:",
        "encryption in transit: All communication between your device and our servers is protected using industry‑standard secure protocols.",
        "access controls: Access to stored data is restricted to authorized systems and personnel, following role‑based permissions.",
        "monitoring and threat detection: We monitor the service for unusual activity and take steps to prevent misuse or unauthorized access.",
        "We continuously improve our safeguards.",
        "8. Data Retention",
        "We retain:",
        "• review text and metadata only as long as needed to provide the service",
        "• training‑eligible data only when you explicitly provide feedback",
        "• logs and security data only as required for safety and compliance",
        "Because UpRevue does not store personal identifiers, we can only delete or export data when the user provides the review text, review ID, or sufficient details to uniquely identify their submitted review. If the user cannot provide such information, we may be unable to locate or erase the data.",
        "Deletion is also used to fulfill requests to restrict processing or object to certain uses, as UpRevue stores only minimal, non‑identifying data.",
        "You may request deletion at any time.",
        "9. Your Rights (GDPR)",
        "If you are located in the EU/EEA, you have the right to:",
        "• access your data",
        "• request deletion",
        "• restrict processing (fulfilled via deletion)",
        "• object to certain uses (fulfilled via deletion)",
        "• export your data",
        "Because UpRevue does not store personal identifiers, these rights apply only when you can provide the review text or enough details to uniquely identify your submitted review.",
        "10. International Transfers",
        "UpRevue does not transfer personal data internationally.",
        "Because we do not store personal identifiers and process only anonymous review content, GDPR rules on international transfers do not apply.",
        "11. Changes to This Policy",
        "We may update this Privacy Policy periodically. When we do, we update the Last updated date and notify users when appropriate.",
        "12. Contact",
        "For privacy questions or GDPR requests, contact: info@uprevue.com",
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
    // Cookie Banner
    cookieBanner: {
      text: "Χρησιμοποιούμε απαραίτητα cookies και ανάλυση φιλική προς την ιδιωτικότητα — χωρίς παρακολούθηση ή διαφημιστικά cookies.",
      ok: "ΟΚ",
      ariaLabel: "Ειδοποίηση cookies",
    },
    // Privacy Policy Page
    privacyPage: {
      title: "Πολιτική Απορρήτου",
      paragraphs: [
        "Τελευταία ενημέρωση: 4 Ιανουαρίου 2026",
        "Η παρούσα Πολιτική Απορρήτου εξηγεί πώς το UpRevue συλλέγει, χρησιμοποιεί και προστατεύει τις περιορισμένες πληροφορίες που επεξεργάζεται η υπηρεσία. Με τη χρήση του UpRevue, αποδέχεσαι τις πρακτικές που περιγράφονται παρακάτω.",
        "1. Πληροφορίες που Συλλέγουμε",
        "Το UpRevue έχει σχεδιαστεί να λειτουργεί με ελάχιστα δεδομένα. Δεν συλλέγουμε ονόματα, emails, στοιχεία λογαριασμού ή άλλα προσωπικά αναγνωριστικά.",
        "Επεξεργαζόμαστε μόνο τα ακόλουθα:",
        "• κείμενο κριτικής επισκέπτη",
        "• πόλη διαμονής",
        "• περιοχή διαμονής",
        "• ημερομηνία διαμονής",
        "• προαιρετικό σχόλιο χρήστη (Μου αρέσει, Δεν μου αρέσει, Άδικο)",
        "Προσωπικά δεδομένα μέσα στις κριτικές",
        "Αν μια κριτική περιέχει προσωπικές πληροφορίες, αντιμετωπίζεται ως περιεχόμενο που παρέχει ο χρήστης. Είναι:",
        "• επεξεργασμένο μόνο για τη δημιουργία απάντησης AI",
        "• όχι αποθηκευμένο μακροχρόνια",
        "• όχι χρησιμοποιημένο για εκπαίδευση εκτός αν δώσεις ρητά feedback (Μου αρέσει, Δεν μου αρέσει, Άδικο)",
        "• διαγράψιμο οποιαδήποτε στιγμή μετά από αίτημα",
        "2. Πώς Χρησιμοποιούμε τις Πληροφορίες",
        "Χρησιμοποιούμε τα δεδομένα αποκλειστικά για:",
        "• δημιουργία προτάσεων απάντησης με AI",
        "• λειτουργία και συντήρηση της υπηρεσίας",
        "• βελτίωση ακρίβειας και ποιότητας όταν δίνεις ρητά feedback",
        "• ασφάλεια και αποτροπή κατάχρησης",
        "Δεν χρησιμοποιούμε τα δεδομένα σου για διαφήμιση, προφίλ ή άσχετους σκοπούς.",
        "3. Χρήση AI και Εκπαίδευση Μοντέλου",
        "Το UpRevue χρησιμοποιεί AI για να δημιουργεί προτεινόμενες απαντήσεις.",
        "Πώς επεξεργάζεται τα δεδομένα σου",
        "• Το κείμενο εισόδου επεξεργάζεται προσωρινά για τη δημιουργία απάντησης",
        "• Η παραγόμενη έξοδος επιστρέφεται στη συσκευή σου",
        "• Τα δεδομένα δεν χρησιμοποιούνται για εκπαίδευση εξωτερικών συστημάτων AI",
        "Εκπαίδευση με ρητή συγκατάθεση",
        "Χρησιμοποιούμε τα δεδομένα για βελτίωση μοντέλου μόνο όταν παρέχεις feedback, όπως:",
        "• κλικ σε Μου αρέσει",
        "• κλικ σε Δεν μου αρέσει",
        "• επισήμανση ως Άδικο",
        "Αυτές οι ενέργειες αποτελούν σαφή συγκατάθεση για χρήση εισόδου και εξόδου στην εκπαίδευση.",
        "Αν δεν παρέχεις feedback, τα δεδομένα σου δεν χρησιμοποιούνται για εκπαίδευση.",
        "4. Περιφερειακή Βελτιστοποίηση",
        "Το UpRevue είναι διαθέσιμο παγκοσμίως, αλλά το μοντέλο είναι προς το παρόν εκπαιδευμένο και βελτιστοποιημένο ειδικά για την Ελλάδα και έχει σχεδιαστεί να κατανοεί ελληνικά μοτίβα κριτικών. Αυτό επηρεάζει μόνο την ποιότητα των απαντήσεων, όχι τη διαθεσιμότητα της υπηρεσίας.",
        "5. Νομική Βάση (GDPR)",
        "Επεξεργαζόμαστε δεδομένα βάσει:",
        "• Εκτέλεσης σύμβασης — η επεξεργασία κειμένου κριτικής είναι αναγκαία για την κύρια λειτουργία του UpRevue (δημιουργία προτάσεων απάντησης με AI).",
        "• Έννομων συμφερόντων — επεξεργαζόμαστε ελάχιστα τεχνικά δεδομένα (ανωνυμοποιημένα μοτίβα χρήσης, σφάλματα) για συντήρηση, ασφάλεια και βελτίωση.",
        "• Ρητής συγκατάθεσης — συλλέγουμε δεδομένα εκπαίδευσης μόνο όταν παρέχεις ρητά feedback (Μου αρέσει, Δεν μου αρέσει, Άδικο).",
        "• Συμμόρφωσης με νομικές υποχρεώσεις — διατηρούμε περιορισμένα τεχνικά αρχεία και ανταποκρινόμαστε σε αιτήματα βάσει GDPR και άλλων νόμων.",
        "Επειδή δεν συλλέγουμε προσωπικά αναγνωριστικά, τα δεδομένα που επεξεργαζόμαστε είναι συνήθως μη προσωπικά, εκτός αν το ίδιο το κείμενο κριτικής περιέχει προσωπικές πληροφορίες.",
        "6. Κοινοποίηση Πληροφοριών",
        "Το UpRevue δεν πουλά, δεν κοινοποιεί και δεν αποκαλύπτει τα δεδομένα σου σε τρίτους.",
        "Τα δεδομένα επεξεργάζονται μόνο εντός της δικής μας υποδομής για την παροχή της υπηρεσίας.",
        "7. Ασφάλεια Δεδομένων",
        "Εφαρμόζουμε τεχνικά και οργανωτικά μέτρα προστασίας, όπως:",
        "κρυπτογράφηση κατά τη μεταφορά: Όλη η επικοινωνία μεταξύ της συσκευής σου και των διακομιστών μας προστατεύεται με βιομηχανικά πρότυπα ασφαλών πρωτοκόλλων.",
        "έλεγχοι πρόσβασης: Η πρόσβαση στα αποθηκευμένα δεδομένα περιορίζεται σε εξουσιοδοτημένα συστήματα και προσωπικό, σύμφωνα με δικαιώματα βάσει ρόλων.",
        "παρακολούθηση και ανίχνευση απειλών: Παρακολουθούμε την υπηρεσία για ασυνήθιστη δραστηριότητα και λαμβάνουμε μέτρα για αποτροπή κατάχρησης ή μη εξουσιοδοτημένης πρόσβασης.",
        "Βελτιώνουμε συνεχώς τις δικλείδες ασφαλείας μας.",
        "8. Διατήρηση Δεδομένων",
        "Διατηρούμε:",
        "• κείμενο κριτικής και μεταδεδομένα μόνο όσο απαιτείται για την παροχή της υπηρεσίας",
        "• δεδομένα κατάλληλα για εκπαίδευση μόνο όταν παρέχεις ρητά feedback",
        "• αρχεία και δεδομένα ασφάλειας μόνο όσο απαιτείται για ασφάλεια και συμμόρφωση",
        "Επειδή το UpRevue δεν αποθηκεύει προσωπικά αναγνωριστικά, μπορούμε να διαγράψουμε ή να εξάγουμε δεδομένα μόνο αν μας παρέχεις το κείμενο της κριτικής, αναγνωριστικό κριτικής ή αρκετά στοιχεία για να εντοπίσουμε τη συγκεκριμένη υποβολή. Αν δεν μπορείς να τα παρέχεις, ίσως να μην είναι εφικτός ο εντοπισμός ή η διαγραφή.",
        "Η διαγραφή χρησιμοποιείται επίσης για την ικανοποίηση αιτημάτων περιορισμού επεξεργασίας ή αντίρρησης, καθώς το UpRevue αποθηκεύει μόνο ελάχιστα, μη αναγνωριστικά δεδομένα.",
        "Μπορείς να ζητήσεις διαγραφή ανά πάσα στιγμή.",
        "9. Τα Δικαιώματά σου (GDPR)",
        "Αν βρίσκεσαι στην ΕΕ/ΕΟΧ, έχεις δικαίωμα:",
        "• πρόσβασης στα δεδομένα σου",
        "• διαγραφής",
        "• περιορισμού επεξεργασίας (ικανοποιείται με διαγραφή)",
        "• αντίρρησης σε ορισμένες χρήσεις (ικανοποιείται με διαγραφή)",
        "• εξαγωγής δεδομένων",
        "Επειδή δεν αποθηκεύουμε προσωπικά αναγνωριστικά, τα δικαιώματα εφαρμόζονται μόνο όταν μπορείς να παράσχεις το κείμενο της κριτικής ή αρκετά στοιχεία για μοναδικό εντοπισμό.",
        "10. Διεθνείς Μεταφορές",
        "Το UpRevue δεν μεταφέρει προσωπικά δεδομένα διεθνώς.",
        "Επειδή δεν αποθηκεύουμε προσωπικά αναγνωριστικά και επεξεργαζόμαστε μόνο ανώνυμο περιεχόμενο κριτικών, οι κανόνες του GDPR για διεθνείς μεταφορές δεν εφαρμόζονται.",
        "11. Αλλαγές στην Πολιτική",
        "Ενδέχεται να ενημερώνουμε περιοδικά την Πολιτική Απορρήτου. Όταν το κάνουμε, ενημερώνουμε την ημερομηνία «Τελευταία ενημέρωση» και ειδοποιούμε όπου ενδείκνυται.",
        "12. Επικοινωνία",
        "Για θέματα απορρήτου ή αιτήματα GDPR, επικοινώνησε: info@uprevue.com",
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
