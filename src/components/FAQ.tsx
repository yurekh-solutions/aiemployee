import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card } from "@/components/ui/card";

const FAQ = () => {
  const faqCategories = [
    {
      title: "Voice AI / Inbound Call Automation FAQs",
      questions: [
        {
          question: "Will the AI answer every call? What if it can't help the customer?",
          answer: "Your AI Employee is designed to handle the majority of incoming calls professionally. If a call requires human intervention or becomes too complex, the AI will smoothly transfer the call to your team or take a detailed message for follow-up."
        },
        {
          question: "What if I already have a phone number? Do I have to change it?",
          answer: "No, you don't need to change your existing phone number. We can integrate with your current phone system and number seamlessly."
        },
        {
          question: "Can the AI understand accents or different ways people talk?",
          answer: "Yes, our AI is trained to understand various accents and speaking styles. It uses advanced natural language processing to comprehend different dialects and speech patterns."
        },
        {
          question: "How will I know what customers are asking my AI?",
          answer: "You'll receive detailed summaries and recordings of every interaction via email. You can also access a dashboard with all call logs, transcripts, and analytics."
        },
        {
          question: "Can I customize how the AI responds?",
          answer: "Absolutely! During onboarding, we'll train your AI to match your business tone, style, and specific responses. You can update and modify responses as needed."
        },
        {
          question: "What if the customer gets frustrated with the AI?",
          answer: "The AI is programmed to recognize frustration and will immediately offer to transfer to a human representative or take detailed information for priority callback."
        },
        {
          question: "Does it work 24/7, including holidays and weekends?",
          answer: "Yes, your AI Employee works around the clock, 365 days a year, ensuring you never miss a potential customer call."
        },
        {
          question: "How long does it take to set up and start using it?",
          answer: "Typically 3-5 business days from onboarding to go-live. This includes training the AI on your business specifics and integrating with your systems."
        },
        {
          question: "Is this better than hiring a virtual receptionist?",
          answer: "AI Employee offers several advantages: 24/7 availability, no sick days, consistent performance, detailed analytics, and significantly lower cost than human staff."
        },
        {
          question: "Can the AI collect customer information like names and emails?",
          answer: "Yes, the AI is excellent at collecting and organizing customer information, lead details, and appointment preferences, then storing them in your preferred system."
        }
      ]
    },
    {
      title: "Conversational AI / Chatbot Automation FAQs",
      questions: [
        {
          question: "Does the chatbot only work on websites?",
          answer: "No, our AI works across multiple platforms including your website, WhatsApp, Facebook Messenger, Instagram DMs, SMS, and other messaging channels."
        },
        {
          question: "Can the chatbot help me generate leads or book appointments?",
          answer: "Absolutely! The chatbot is specifically designed to qualify leads, collect contact information, and book appointments directly into your calendar system."
        },
        {
          question: "What if a customer starts a chat with a very specific or unusual question?",
          answer: "The AI is trained on your business knowledge base, but if it encounters something outside its scope, it will collect the question and route it to your team for follow-up."
        }
      ]
    },
    {
      title: "Reputation Management FAQs",
      questions: [
        {
          question: "How does your AI help improve my reviews and reputation?",
          answer: "Our AI automatically requests reviews from satisfied customers, monitors your online reputation across platforms, and helps you respond to reviews promptly and professionally."
        },
        {
          question: "What if I get a bad review? Can your system handle that?",
          answer: "Yes, the system alerts you immediately about negative reviews and can help draft professional responses. It also works to identify unhappy customers before they leave reviews, giving you a chance to resolve issues."
        }
      ]
    }
  ];

  return (
    <section id="faqs" className="py-20 bg-gradient-to-b from-background to-card">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="text-gradient">Frequently Asked Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Everything you need to know about AI Employee
          </p>
        </div>

        <div className="space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <Card key={categoryIndex} className="p-8 bg-card/50 backdrop-blur-sm border border-border">
              <h3 className="text-2xl font-bold text-primary mb-6">{category.title}</h3>
              
              <Accordion type="single" collapsible className="space-y-4">
                {category.questions.map((faq, faqIndex) => (
                  <AccordionItem 
                    key={faqIndex} 
                    value={`item-${categoryIndex}-${faqIndex}`}
                    className="border border-border rounded-lg px-4"
                  >
                    <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
          <p className="text-muted-foreground mb-6">
            Contact our team for personalized answers and support
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
