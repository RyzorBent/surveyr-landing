import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "How does ResearchAI work?",
      answer: "ResearchAI uses WhatsApp as the primary channel for conducting AI-powered interviews and diary studies. Simply define your research questions, invite participants via WhatsApp link or SMS, and our AI guides natural conversations with intelligent follow-ups. All responses are automatically analyzed to extract themes, sentiment, and actionable insights."
    },
    {
      question: "Why conduct research through WhatsApp?",
      answer: "WhatsApp is the most-used messaging platform in African and emerging markets, with users checking it multiple times daily. This familiarity leads to 89% response rates compared to just 12% with email. Participants engage more naturally in a conversational format they already trust, resulting in more authentic and detailed responses."
    },
    {
      question: "How do you ensure data quality?",
      answer: "Our AI-powered system validates responses in real-time, prompting clarifying follow-ups when needed. We filter out low-quality or bot-like responses automatically. Every conversation is analyzed for consistency, and our sentiment detection helps identify genuine insights versus surface-level answers."
    },
    {
      question: "What types of questions can I ask?",
      answer: "ResearchAI supports open-ended questions, multiple choice, rating scales, image-based questions, and voice note responses. Our AI adapts the conversation flow based on participant answers, enabling branching logic and deep-dive follow-ups without manual intervention."
    },
    {
      question: "How do you recruit research participants?",
      answer: "We offer multi-channel recruitment including shareable WhatsApp links, SMS invitations, QR codes, and panel integrations. You can also import your own participant lists. Our platform handles consent collection, screening questions, and incentive distribution automatically."
    },
    {
      question: "Is my data protected and compliant?",
      answer: "Yes, we maintain full compliance with GDPR, POPIA, and other data protection regulations. All participant data is encrypted end-to-end, anonymized on request, and stored securely with explicit consent management. You control data retention periods and participant access rights."
    },
    {
      question: "How does AI-powered analysis work?",
      answer: "Our AI automatically transcribes and analyzes all conversations, extracting themes, sentiment patterns, and key insights. It identifies emerging trends across responses, highlights pain points and opportunities, and generates executive summaries—turning hours of manual analysis into minutes."
    },
    {
      question: "Can I customize the research experience?",
      answer: "Absolutely. You can customize conversation tone, branding, welcome messages, and follow-up timing. Set up automated reminders, define skip logic, and create personalized participant journeys. Enterprise plans include full white-label options with your own branding."
    }
  ];

  return (
    <section id="faq" className="py-24 px-4 bg-background-alt scroll-mt-16">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-h2 text-center mb-12 text-foreground">
          Common questions
        </h2>

        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`} 
              className="border-0 border-b border-border"
            >
              <AccordionTrigger className="text-left text-body font-medium hover:no-underline py-6 text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-body pb-6">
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
