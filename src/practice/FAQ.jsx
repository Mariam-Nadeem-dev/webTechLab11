
import { useState } from "react";

const faqs = [
  {
    id: 1,
    question: "What products do you sell?",
    answer:
      "We offer bakery treats such as brownies, nankhatai, cookies, cupcakes and cafe drinks.",
  },
  {
    id: 2,
    question: "How can I place an order?",
    answer:
      "Choose your favourite products, add them to My Box and review your order.",
  },
  {
    id: 3,
    question: "Do you offer delivery?",
    answer:
      "Delivery charges are Rs 100 for orders below Rs 3,000. Delivery is free for orders of Rs 3,000 or more.",
  },
  {
    id: 4,
    question: "Can I customize a cake?",
    answer:
      "Yes! Use our Custom Cake Studio to choose the cake size, flavour, message and candles.",
  },
  {
    id: 5,
    question: "How much does a custom cake cost?",
    answer:
      "A 1-pound cake costs Rs 1,800 and a 2-pound cake costs Rs 3,400. A personalized message costs Rs 150 and candles cost Rs 100 extra.",
  },
  {
    id: 6,
    question: "Can I cancel my order?",
    answer:
      "Please contact our shop directly to request an order cancellation.",
  },
];

function FAQ() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="faq-section" id="faq">
      <div className="faq-heading">
        <span>NEED TO KNOW?</span>
        <h2>Frequently Asked Questions</h2>
        <p>Here are a few things you might want to know.</p>
      </div>

      <div className="faq-list">
        {faqs.map((faq) => {
          const isOpen = openId === faq.id;

          return (
            <article
              className={`faq-item ${isOpen ? "faq-open" : ""}`}
              key={faq.id}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() =>
                  setOpenId(isOpen ? null : faq.id)
                }
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <p className="faq-answer">{faq.answer}</p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default FAQ;
