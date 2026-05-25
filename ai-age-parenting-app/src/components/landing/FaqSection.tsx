import { AccordionItem } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does the assessment take?",
    answer: "The assessment consists of 18 simple, observational questions and takes roughly 3 to 5 minutes to complete on your mobile device."
  },
  {
    question: "Is this free?",
    answer: "Yes, taking the assessment and receiving your child's personalized development snapshot is 100% free."
  },
  {
    question: "Who is this for?",
    answer: "This tool is designed specifically for parents of children aged 3 to 6 years old who want to understand their child's cognitive and emotional readiness."
  },
  {
    question: "Will I get personalized insights?",
    answer: "Absolutely. You will immediately receive a customized report breaking down your child's strengths and growth opportunities across our 5 Cs framework."
  }
]

export function FaqSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">
          Frequently Asked Questions
        </h2>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  )
}
