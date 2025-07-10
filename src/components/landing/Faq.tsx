import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const faqs = [
    {
        question: "What services are included?",
        answer: "We offer a comprehensive suite of SEO services including keyword research, on-page optimization, backlink analysis, performance tracking, and competitive analysis. Our plans are designed to scale with your business needs."
    },
    {
        question: "How does it work?",
        answer: "Our platform connects to your website and Google Analytics to pull in data. Our AI then analyzes this data to provide actionable insights and recommendations to improve your SEO performance. You can track your progress through our intuitive dashboard."
    },
    {
        question: "How do I get started?",
        answer: "Getting started is easy! Simply choose a pricing plan that fits your needs and sign up for a free trial. You can connect your website and start seeing results in minutes. No credit card is required for the trial."
    },
    {
        question: "How can I contact you?",
        answer: "You can contact our support team 24/7 through the contact form on our website or by emailing support@seotalos.com. Pro and Premium plan users have access to priority support."
    }
]

export default function Faq() {
  return (
    <section id="faq" className="py-20 md:py-32">
        <div className="container mx-auto px-4 max-w-3xl">
            <div className="text-left mb-12">
                 <Badge variant="outline" className="mb-4 bg-card/50 border-border">FAQ</Badge>
                 <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight font-display">Your Questions Answered</h2>
            </div>
            <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="bg-card/50 backdrop-blur-sm border-border rounded-lg mb-4 px-4">
                        <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                            {faq.answer}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    </section>
  )
}
