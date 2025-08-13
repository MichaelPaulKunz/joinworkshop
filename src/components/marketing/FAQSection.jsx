import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQSection() {
    const faqs = [
        {
            question: "How does the feedback process work?",
            answer: "Once you upload a piece, you can invite specific reviewers. They can highlight any part of your text and leave inline comments. All feedback is collected in a dedicated sidebar, allowing for focused, contextual conversations about your work."
        },
        {
            question: "Is my writing private and secure?",
            answer: "Absolutely. Your work is only visible to you and the collaborators you explicitly invite. You have full control over who sees your pieces. We use industry-standard security practices to protect your intellectual property."
        },
        {
            question: "Can I manage different drafts or versions of my story?",
            answer: "Yes. Our version management system is a core feature. You can create new versions of any piece, allowing you to revise and experiment freely while always keeping a clear history of your work's evolution."
        },
        {
            question: "What types of writing are suitable for Workshop?",
            answer: "Workshop is designed for a wide range of creative and academic writing, including novels, short stories, poetry, screenplays, essays, and research papers. Any work that benefits from detailed peer review is a great fit."
        },
    ];

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
        >
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem value={`item-${index}`} key={index}>
                        <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline">
                            {faq.question}
                        </AccordionTrigger>
                        <AccordionContent className="text-gray-600 text-base leading-relaxed">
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