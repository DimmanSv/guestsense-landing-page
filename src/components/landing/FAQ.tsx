import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does GuestSense generate replies?",
    answer:
      "GuestSense uses advanced AI trained specifically on hospitality communication. It analyzes the guest's review, identifies key concerns, and generates a response that's professional, empathetic, and reputation-safe. The AI understands context and tone to create replies that sound authentically human.",
  },
  {
    question: "Are the AI-generated replies safe to post?",
    answer:
      "Yes. Our AI is specifically designed to avoid language that could be seen as defensive, admitting fault, or legally risky. Every reply is crafted to acknowledge guest concerns professionally while protecting your position as a host.",
  },
  {
    question: "Can I edit the replies before posting?",
    answer:
      "Absolutely. GuestSense gives you a starting point—a well-crafted professional response. You can copy it, customize it with personal touches, and make it your own before posting to Airbnb.",
  },
  {
    question: "Does GuestSense work for other platforms besides Airbnb?",
    answer:
      "While GuestSense is optimized for Airbnb hosts, the replies work great for VRBO, Booking.com, and other short-term rental platforms. The professional, guest-focused tone translates across all hospitality platforms.",
  },
  {
    question: "What if I'm not satisfied with the generated reply?",
    answer:
      "You can regenerate a new reply with different tone options, or adjust settings to get a response that better fits your situation. Our Pro plan includes unlimited regenerations so you can always find the perfect response.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes. We take data security seriously. Guest reviews you paste are processed securely and are not stored permanently or shared with third parties. Your privacy and your guests' privacy are protected.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to know about GuestSense.
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          className="animate-fade-in-up animation-delay-100"
        >
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-foreground hover:text-primary">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
