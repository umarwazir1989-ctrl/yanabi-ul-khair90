import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FaqCard from "../ui/FaqCard";
import { faqs } from "@/data/faq";

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-gray-50">
      <Container>

        <SectionTitle
          title="اکثر پوچھے جانے والے سوالات"
          subtitle="طلبہ کے عام سوالات اور ان کے جوابات"
        />

        <div className="grid md:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <FaqCard
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>

      </Container>
    </section>
  );
}