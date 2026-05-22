import { faqSection, faqs } from '@/content/site'

export default function FAQ() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FFD60A] text-[#1A1A1A] text-sm font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
            {faqSection.badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] leading-tight">
            {faqSection.titleLeading} <span className="text-[#FF6B2B]">{faqSection.titleAccent}</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={i} className="faq-item">
              <summary>
                <span className="font-bold text-[#1A1A1A] text-lg pr-4">{faq.question}</span>
                <span className="faq-icon">+</span>
              </summary>
              <div className="faq-answer-wrap">
                <div className="faq-answer-inner">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
