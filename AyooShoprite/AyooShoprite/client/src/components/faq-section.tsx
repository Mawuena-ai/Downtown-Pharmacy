import { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { FAQ_ITEMS } from '@/lib/constants';

export function FAQSection() {
  return (
    <section className="container mx-auto max-w-7xl px-4 py-12" data-testid="faq-section">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8" data-testid="faq-title">
          Frequently Asked Questions
        </h2>
        
        <Accordion type="single" collapsible className="space-y-4">
          {FAQ_ITEMS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id} className="border border-gray-200 rounded-lg">
              <AccordionTrigger 
                className="px-6 py-4 text-left hover:bg-gray-50 data-[state=open]:bg-gray-50"
                data-testid={`faq-trigger-${faq.id}`}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent 
                className="px-6 pb-4"
                data-testid={`faq-content-${faq.id}`}
              >
                <p className="text-gray-700">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
