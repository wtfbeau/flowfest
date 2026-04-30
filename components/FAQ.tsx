const faqs = [
  {
    question: 'What is FlowFest?',
    answer: 'FlowFest is a community-driven festival for WebFlow designers, developers, and creators. It\'s a gathering of like-minded people who love building on the web, sharing ideas, and connecting over good vibes.',
  },
  {
    question: 'Where and when does it take place?',
    answer: 'FlowFest tours multiple cities throughout the year. Check the schedule page for upcoming dates and locations near you. Each event runs for a full day packed with talks, workshops, and networking.',
  },
  {
    question: 'Who is this event for?',
    answer: 'FlowFest is for designers, developers, freelancers, agency owners, and anyone who builds on the web or is curious about the no-code/low-code movement. All skill levels are welcome.',
  },
  {
    question: 'How do I get a ticket?',
    answer: 'Tickets are available through our website. Early bird pricing is available for a limited time. Group discounts are also offered for teams of 4 or more.',
  },
  {
    question: 'Are there speaker applications open?',
    answer: 'Yes! We\'re always looking for passionate community members to share their stories. Submit your talk proposal through the speakers page and our team will get back to you within 2 weeks.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'Tickets are fully refundable up to 14 days before the event. After that, tickets can be transferred to another attendee at no extra cost.',
  },
  {
    question: 'Will sessions be recorded?',
    answer: 'Select sessions will be recorded and made available to ticket holders after the event. We encourage live attendance to get the full festival experience!',
  },
]

export default function FAQ() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block bg-[#FFD60A] text-[#1A1A1A] text-sm font-bold px-4 py-1 rounded-full mb-4 uppercase tracking-wide">
            Got Questions?
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-[#1A1A1A] leading-tight">
            Frequently Asked <span className="text-[#FF6B2B]">Questions</span>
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
