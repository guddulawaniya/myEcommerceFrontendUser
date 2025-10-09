// pages/faq.js

'use client'
import { useState } from 'react';

const faqs = [
  {
    question: 'How do I place an order?',
    answer: 'To place an order, browse products, add to cart, and proceed to checkout by providing shipping and payment details.'
  },
  {
    question: 'What payment methods are accepted?',
    answer: 'We accept credit/debit cards, net banking, UPI, and cash on delivery where applicable.'
  },
  {
    question: 'How do I track my order?',
    answer: 'After placing an order, go to Your Orders page to see the current status and tracking information.'
  },
  {
    question: 'What is the return policy?',
    answer: 'Returns are accepted within 7 days of delivery for most products, subject to product condition and category rules.'
  },
  {
    question: 'How do I cancel my order?',
    answer: 'You can cancel your order before it is shipped from the Your Orders section by selecting the order and clicking Cancel.'
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="pt-30 max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Frequently Asked Questions</h1>
      <div className="bg-white shadow-md rounded-md divide-y divide-gray-200">
        {faqs.map((faq, index) => (
          <div key={index} className="p-4 cursor-pointer" onClick={() => toggle(index)}>
            <h2 className="text-lg font-medium text-gray-900 flex justify-between items-center">
              {faq.question}
              <span className="ml-4 text-indigo-600">{activeIndex === index ? '-' : '+'}</span>
            </h2>
            {activeIndex === index && (
              <p className="mt-2 text-gray-700">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
