import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    business: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to a backend/API
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="max-w-md text-center">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Thanks for Reaching Out!
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            I'll get back to you within 24 hours with your free website audit.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-primary"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="section bg-gradient-to-b from-white to-primary-bg">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get Your Free Website Audit
            </h1>
            <p className="text-xl text-gray-600">
              Tell me about your business and I'll send you a detailed performance audit within 24 hours.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="input"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="input"
                  placeholder="021 123 4567"
                />
              </div>

              <div>
                <label htmlFor="business" className="block text-sm font-medium text-gray-700 mb-2">
                  Business Name & Location
                </label>
                <input
                  type="text"
                  id="business"
                  name="business"
                  value={formData.business}
                  onChange={handleChange}
                  className="input"
                  placeholder="The Mill Cafe, Otorohanga"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Tell Me About Your Project *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="input resize-none"
                  placeholder="I need a new website for my farm stay business. My current site is really slow and I'm not getting many enquiries..."
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Get My Free Audit
              </button>

              <p className="text-sm text-gray-500 text-center">
                I'll respond within 24 hours with your website audit and next steps.
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="section bg-secondary-bg">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  question: 'How long does it take to build a website?',
                  answer: 'Most projects take 2-4 weeks from start to launch, depending on complexity and content readiness.',
                },
                {
                  question: 'Do I need to provide content?',
                  answer: 'I can help with content creation, or work with what you have. We\'ll figure out the best approach during the audit.',
                },
                {
                  question: 'What if I already have a website?',
                  answer: 'Perfect! I can audit your existing site and recommend improvements to speed, SEO, and conversions.',
                },
                {
                  question: 'Do you work with businesses outside rural areas?',
                  answer: 'Absolutely! While I specialize in rural businesses, I work with anyone who values fast, effective websites.',
                },
              ].map((faq, index) => (
                <div key={index} className="card">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
