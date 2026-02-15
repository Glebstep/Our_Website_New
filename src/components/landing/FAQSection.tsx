import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "How does the AI find trending opportunities?",
    a: "Our AI analyzes millions of data points from social media platforms, marketplaces, search trends, and industry reports to surface emerging niches and high-demand products before they become mainstream.",
  },
  {
    q: "What platforms does it support?",
    a: "We currently support TikTok, YouTube, Amazon, Etsy, Shopify trends, Google Trends, and Reddit — with more platforms being added regularly.",
  },
  {
    q: "How accurate is the market validation score?",
    a: "Our validation score has a 98% correlation with real-world market performance based on historical data. It factors in demand growth, competition density, monetization potential, and trend velocity.",
  },
  {
    q: "Can I cancel my Pro subscription anytime?",
    a: "Yes — no contracts, no commitments. Cancel anytime from your dashboard. You'll keep Pro access until the end of your billing period.",
  },
  {
    q: "Is there an API available?",
    a: "API access is coming soon for Pro users. Join the waitlist in your dashboard to get early access.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Frequently Asked <span className="text-gradient-primary">Questions</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary py-5 text-sm font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm pb-5 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
