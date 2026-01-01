import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "GuestSense saved me from responding emotionally to a frustrating review. The AI reply was perfect—professional and calm. My rating actually improved after using it.",
    author: "Sarah M.",
    location: "Austin, TX",
    rating: 5,
  },
  {
    quote:
      "I manage 12 properties and used to spend hours on review responses. Now it takes minutes. The quality is consistently better than what I was writing myself.",
    author: "Marcus J.",
    location: "Miami, FL",
    rating: 5,
  },
  {
    quote:
      "A guest left a review that could have hurt my business. GuestSense helped me respond in a way that actually made me look more professional. Incredible tool.",
    author: "Emily R.",
    location: "Denver, CO",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Trusted by Hosts Everywhere
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what other Airbnb hosts are saying about GuestSense.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className={`bg-card rounded-xl p-6 border border-border animate-fade-in-up animation-delay-${(index + 1) * 100}`}
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-chart-4 fill-chart-4"
                  />
                ))}
              </div>
              <blockquote className="text-foreground mb-6">
                "{testimonial.quote}"
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-3">
                  <span className="text-primary font-semibold">
                    {testimonial.author[0]}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.author}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
