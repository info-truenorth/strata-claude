import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Icon from '../components/Icon';

export default function Home() {
  const benefits = [
    {
      title: 'Loads Fast on Rural Internet',
      description: 'Your website loads in under 2 seconds, even on 4G with one bar of signal. We optimize every layer—images, code, and content—so your customers never see a loading screen. Fast websites don\'t just look professional. They convert.',
      icon: 'fast',
    },
    {
      title: 'Simple Pricing, No Hidden Costs',
      description: 'You\'ll know exactly what you\'re paying for before we start. No surprise fees. No ongoing charges you didn\'t expect. Every service is broken down layer by layer, so you understand where your investment goes.',
      icon: 'money',
    },
    {
      title: 'We Speak Your Language, Not Tech Jargon',
      description: 'SEO. CMS. Conversion rate optimization. If your web designer sounds like they\'re speaking another language, something\'s wrong. I explain every decision in plain English, so you understand how your website works and why each layer matters.',
      icon: 'chat',
    },
    {
      title: 'Results You Can Measure',
      description: 'Websites aren\'t just pretty pictures. They\'re tools that bring in customers. I show you the numbers that matter: more enquiries, more bookings, more revenue. Every layer of your website is built to drive growth for your business.',
      icon: 'growth',
    },
  ];

  const testimonials = [
    {
      quote: 'Stephanie built our website layer by layer, explaining everything. Now we show up on Google and get 3-4 enquiries a week. Best investment we\'ve made.',
      author: 'Emma T.',
      business: 'The Mill Cafe, Otorohanga',
    },
    {
      quote: 'Our old website took 8 seconds to load. Stephanie got it down to 1.6 seconds. We\'ve seen a 40% increase in bookings since launch.',
      author: 'Sarah M.',
      business: 'Hillside Farm Stay, Martinborough',
    },
    {
      quote: 'I\'m a plumber, not a computer guy. Stephanie made the whole process simple and I finally have a professional website that brings in work.',
      author: 'Tom F.',
      business: 'Fletcher Plumbing, Greymouth',
    },
  ];

  const stats = [
    { value: '50+', label: 'rural businesses helped get found online' },
    { value: '45%', label: 'average increase in enquiries within 3 months' },
    { value: '<2s', label: 'average load time on 4G' },
    { value: '100%', label: 'transparent pricing, every project' },
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Discovery Call',
      period: 'Week 1',
      description: 'We start with a free 30-minute call. I learn about your business, your customers, and your goals. You ask questions. I explain what\'s possible and recommend the right approach for your budget.',
    },
    {
      step: 2,
      title: 'Planning & Design',
      period: 'Week 1-2',
      description: 'I create a simple plan for your website: what pages you need, what content works, and how to get customers to take action. You approve the direction before we build anything.',
    },
    {
      step: 3,
      title: 'Development & Optimization',
      period: 'Week 2-4',
      description: 'I build your website using modern, fast technology. Every page is optimized for mobile and rural internet speeds. You\'ll see progress updates throughout, not radio silence.',
    },
    {
      step: 4,
      title: 'Launch & Training',
      period: 'Week 4-5',
      description: 'We review your website together. I teach you how to update content yourself (if you want to). Then we launch. You get support for the first month to make sure everything runs smoothly.',
    },
  ];

  return (
    <div>
      {/* Hero Section - Enhanced with visual appeal */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary-bg to-white overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-20 right-10 w-72 h-72 bg-secondary rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/50 to-gray-900/40"></div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-block">
              <span className="px-4 py-2 bg-gray-900/70 rounded-full text-white text-sm font-medium backdrop-blur-sm border border-white/30">
                Web Design Built for Rural NZ
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Fast Websites That Actually Work on Rural Internet
            </h1>
            <p className="text-xl md:text-xl text-white mb-6 leading-relaxed">
              No tech jargon. No slow load times. Just websites that perform on 4G and drive real results.
            </p>
            <p className="text-lg text-white/95 mb-10 leading-relaxed">
              Your customers are searching on their phones with patchy 4G. If your website takes more than 2 seconds to load, they've already moved on to your competitor. I build websites that work, layer by layer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary" href="/contact" className="bg-accent text-white hover:bg-accent/90 shadow-lg font-semibold">
                Get Your Free Website Audit
              </Button>
              <Button size="lg" variant="outline" href="#how-it-works" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 shadow-lg font-semibold">
                See How It Works
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Building Your Online Success, Layer by Layer
            </h2>
            <p className="text-lg text-gray-600">
              Every strong website starts with the right foundation. Strata Digital helps rural New Zealand businesses grow online with a structured, transparent approach. Here's what makes us different:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all hover:scale-105">
                <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-primary to-primary-light rounded-lg text-white mb-6">
                  <Icon name={benefit.icon} size="lg" className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 md:py-24 bg-secondary-bg">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted by Rural Businesses Across NZ
            </h2>
            <p className="text-lg text-gray-600">
              Don't take my word for it. Here's what rural business owners say about working with Strata Digital:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <p className="text-gray-700 mb-4 italic leading-relaxed">"{testimonial.quote}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.business}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2 flex items-center justify-center gap-2">
                  <Icon name="check" size="lg" className="text-accent" />
                  {stat.value}
                </div>
                <p className="text-sm text-gray-700">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Build Your Website, Layer by Layer
            </h2>
            <p className="text-lg text-gray-600">
              Every website I build follows the same proven process. No confusion. No surprises. Just clear steps from start to finish.
            </p>
          </div>

          <div className="space-y-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-primary text-white rounded-lg flex items-center justify-center text-2xl font-bold">
                  {step.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {step.title} <span className="text-gray-500 font-normal text-base">({step.period})</span>
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="primary" size="lg" href="/contact">
              Get Your Free Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Build the Foundation of Your Online Success
            </h2>
            <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
              Your competitors already have websites. Your customers are searching on Google right now. The longer you wait, the more business you lose.
            </p>
            <p className="text-lg mb-10 text-white/90">
              Book a free 30-minute consultation. No pressure. No sales pitch. Just an honest conversation about whether a website makes sense for your business right now.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="ghost"
                size="lg"
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100"
              >
                Schedule Your Free Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/portfolio"
                className="border-2 border-white text-white hover:bg-white/20"
              >
                See Our Work First
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
