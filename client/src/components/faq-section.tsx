import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export const faqs = [
  {
    question: "What areas do you deliver to?",
    answer:
      "We offer free delivery within a 20-mile radius of our Vernon, CA location. For deliveries beyond this area, please call us to discuss shipping options and rates.",
  },
  {
    question: "Do I need to be a business to buy from you?",
    answer:
      "No! We are open to the public. Whether you're a fleet operator, owner-operator, or individual truck owner, you can take advantage of our wholesale pricing.",
  },
  {
    question: "What does 'FET included' mean?",
    answer:
      "FET stands for Federal Excise Tax, a tax imposed on the sale of truck tires. Our pricing includes this tax, so the price you see is the price you pay - no hidden fees or surprises.",
  },
  {
    question: "Do you offer financing or payment plans?",
    answer:
      "We accept all major credit cards including Visa, Mastercard, American Express, Discover, as well as Apple Pay and Google Pay. For fleet accounts, please contact our sales team to discuss terms.",
  },
  {
    question: "How quickly can I get my tires?",
    answer:
      "If we have your size in stock, same-day pickup is available at our Vernon warehouse. Deliveries are typically scheduled within 1-2 business days. For urgent needs, call us and we'll do our best to accommodate.",
  },
  {
    question: "Do you offer installation services?",
    answer:
      "Yes! We offer professional on-site tire installation. Our experienced technicians can come to your location or you can bring your truck to our facility. Contact us to schedule an appointment.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We stand behind the quality of our tires. Unused tires in original condition may be returned within 30 days. Mounted tires are subject to inspection. Please see our full return policy or contact us for details.",
  },
  {
    question: "Do you offer fleet discounts?",
    answer:
      "Absolutely! We offer additional discounts for fleet and commercial accounts. Contact our sales team to discuss volume pricing and set up your fleet account.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Got questions? We've got answers. If you don't see what you're looking for, 
            give us a call.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-background rounded-lg border px-6"
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left hover:no-underline py-5">
                  <span className="font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
