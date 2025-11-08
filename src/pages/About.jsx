import Button from '../components/common/Button';

export default function About() {
  const values = [
    {
      title: 'Performance-Obsessed',
      description: 'I test every website on rural 4G before launch. If it doesn\'t load in under 2 seconds, it\'s not ready. Speed isn\'t a nice-to-have. It\'s the foundation layer of every project.',
    },
    {
      title: 'Transparency First',
      description: 'You\'ll know what you\'re paying for, what\'s included, and what timeline to expect. No hidden costs. No surprise ongoing fees. Just honest conversations from start to finish.',
    },
    {
      title: 'Education Over Gatekeeping',
      description: 'I teach you how your website works. No jargon. No condescension. Just plain English explanations so you understand what you\'re investing in and how each layer contributes to your success.',
    },
    {
      title: 'Results-Driven',
      description: 'Pretty websites don\'t pay the bills. Enquiries do. Bookings do. I build every layer of your site to drive real business outcomes: more visibility, more customers, more revenue.',
    },
    {
      title: 'Local Understanding',
      description: 'I get rural constraints. Limited budgets. Seasonal business. Mobile-first customers. Patchy 4G. I\'m not a city agency trying to apply urban solutions to rural problems. I build for your reality.',
    },
  ];

  const credentials = [
    { label: '5+ years', description: 'building high-performance websites' },
    { label: '50+ rural businesses', description: 'across tourism, trades, hospitality, and agriculture' },
    { label: 'React & Tailwind expertise', description: 'for modern, fast websites' },
    { label: 'Average 1.7 second', description: 'load time on rural 4G connections' },
    { label: '100% client satisfaction', description: 'on post-project surveys' },
    { label: 'Member', description: 'of New Zealand Rural Business Network' },
  ];

  const differentiators = [
    {
      title: 'You\'re not hiring an agency.',
      description: 'You\'re working directly with me. No account managers. No ticket numbers. Just clear, direct communication.',
    },
    {
      title: 'You\'re not getting a template.',
      description: 'Every website is custom-built for your business, your customers, and your goals. The foundation is structured, but every layer is tailored to you.',
    },
    {
      title: 'You\'re not left in the dark.',
      description: 'I explain every decision in plain English. You\'ll understand why we build each layer the way we do.',
    },
    {
      title: 'You\'re not stuck paying forever.',
      description: 'Clear pricing upfront. Optional ongoing support. But you own your website and can walk away anytime.',
    },
    {
      title: 'You\'re not just getting a website.',
      description: 'You\'re getting a partner who understands rural business challenges and builds solutions that actually work on rural internet.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-primary-bg">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Strata Digital
            </h1>
            <p className="text-xl text-gray-600">
              Building websites for rural New Zealand, layer by layer
            </p>
          </div>
        </div>
      </section>

      {/* Stephanie's Story Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Why I Only Work With Rural Businesses
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 space-y-6">
              <p>
                I used to build websites for everyone: city agencies, tech startups, corporate clients. The work was fine, but something was missing.
              </p>
              <p>
                Then I took on a project for a rural tourism operator in Southland. Beautiful farm stay. Amazing location. But their website took 8 seconds to load on a phone with rural 4G. The agency that built it never tested it outside of city wifi.
              </p>
              <p className="font-semibold text-lg">
                That's when it clicked.
              </p>
              <p>
                Rural businesses face challenges that city agencies don't understand. Slow internet. Mobile-first customers. Limited budgets. Seasonal business. Everyone searching on phones with patchy reception.
              </p>
              <p>
                You need websites built differently. Lighter. Faster. Smarter. Layer by layer, with rural constraints in mind from day one.
              </p>
              <p className="font-semibold text-lg">
                That's why I started Strata Digital.
              </p>
              <p>
                I build websites specifically for rural New Zealand businesses. Every site loads in under 2 seconds on 4G. Every project is transparent about pricing and process. Every client understands how their website works, not just how it looks.
              </p>
              <div className="bg-secondary-bg p-6 rounded-lg mt-8">
                <p className="text-lg italic text-gray-800 font-medium">
                  "Rural businesses deserve the same quality of web presence as city businesses—without the inflated prices or city assumptions."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values & Approach Section */}
      <section className="py-16 md:py-24 bg-secondary-bg">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Strata Digital Works
            </h2>
            <p className="text-lg text-gray-600">
              These aren't just nice words. These are the principles that guide every decision I make for your website.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-primary mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Experience Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Why Rural Businesses Trust Strata Digital
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {credentials.map((credential, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <p className="font-bold text-gray-900">{credential.label}</p>
                    <p className="text-gray-600">{credential.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed">
              I don't have a big agency office or a team of account managers. It's just me, Stephanie—your tech-savvy neighbor who actually explains things. That keeps costs down and communication direct.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Strata Digital Section */}
      <section className="py-16 md:py-24 bg-primary-bg">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              What Makes Strata Digital Different
            </h2>
            <div className="space-y-6">
              {differentiators.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Build Your Website the Right Way?
            </h2>
            <p className="text-lg mb-8 text-white/90">
              Let's talk about your business and what you need online. No pressure. No sales pitch. Just an honest conversation about whether now is the right time for a website.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="ghost"
                size="lg"
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100"
              >
                Book Your Free 30-Minute Consultation
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/portfolio"
                className="border-2 border-white text-white hover:bg-white/20"
              >
                See portfolio of rural business websites →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
