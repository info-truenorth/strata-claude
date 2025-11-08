import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

export default function HomeV2() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-white">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="font-serif text-6xl lg:text-7xl text-charcoal font-bold leading-tight">
              Digital presence built for rural NZ reality
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              50% of your customers are searching on mobile. We build fast, mobile-first websites optimized for rural 4G connections. Your website loads in under 2 seconds. Your customers actually find you.
            </p>
            <button className="bg-olive-dark hover:bg-olive-darkest text-white px-8 py-4 rounded-full font-semibold transition-colors">
              Learn More ↗
            </button>
          </div>

          {/* Right Image Placeholder */}
          <div className="relative h-96 lg:h-full rounded-2xl overflow-hidden bg-gradient-to-br from-olive-light to-tan">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 bg-white/30 rounded-xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Presence Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl text-charcoal mb-4">
            Digital presence that actually works
          </h2>
          <p className="text-lg text-gray-600 mb-16 max-w-2xl">
            In rural NZ, your website is often the first (and only) impression customers have. We build the complete digital ecosystem you need to get found, trusted, and hired.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {[
              {
                number: '01',
                title: 'Mobile-First, Always',
                description: 'Every site we build is designed for mobile devices first, optimized for slower rural connections, and lightning-fast to load.',
              },
              {
                number: '02',
                title: 'Get Found on Google',
                description: 'Local SEO and Google Business optimization ensure you show up first when customers search for businesses like yours.',
              },
              {
                number: '03',
                title: 'Continuous Content & Socials',
                description: 'Regular blogs, social media posts, and updates keep your business visible and build trust with your community.',
              },
              {
                number: '04',
                title: 'Ongoing Optimization',
                description: 'We continuously monitor, update, and improve your digital presence so it grows alongside your business.',
              },
            ].map((item, index) => (
              <div key={index}>
                <p className="text-5xl font-serif text-olive-medium font-light mb-4">{item.number}</p>
                <h3 className="font-serif text-xl text-charcoal mb-3 font-bold">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <button className="bg-sage-light text-charcoal px-8 py-3 rounded-full font-semibold hover:bg-olive-light transition-colors">
            Discover More
          </button>
        </div>
      </section>

      {/* How We Build Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl text-charcoal mb-16">
            How we build your digital presence
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {[
              {
                step: 1,
                title: 'Discovery & Strategy',
                description:
                  'We analyze your business, competitors, and local market. Then we map out your complete digital presence strategy—website, SEO, content, and social media.',
                color: 'from-olive-light to-tan',
              },
              {
                step: 2,
                title: 'Build & Launch',
                description:
                  'We create your lightning-fast, mobile-first website optimized for rural connections. Set up Google Business, initial SEO, and content foundations.',
                color: 'from-sage-light to-olive-light',
              },
              {
                step: 3,
                title: 'Optimize & Grow',
                description:
                  'Continuous optimization through regular content, SEO improvements, social media management, and performance monitoring. Your digital presence evolves with your business.',
                color: 'from-tan to-olive-light',
              },
            ].map((item, index) => (
              <div key={index} className="space-y-6">
                <div className={`bg-gradient-to-br ${item.color} h-64 rounded-2xl flex items-center justify-center`}>
                  <div className="text-center">
                    <p className="text-6xl font-serif text-charcoal font-light">{item.step}</p>
                  </div>
                </div>
                <h3 className="font-serif text-2xl text-charcoal font-bold">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-5xl text-charcoal mb-16">What rural business owners say</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {[
              {
                quote:
                  '"Before this, customers couldn\'t even find us on Google. Now we\'re the first result when locals search, our website loads instantly on mobile, and we\'re getting calls every day. Completely transformed our business."',
                author: 'Emma T.',
                business: 'The Mill Cafe, Otorohanga',
                image: 'bg-olive-light',
              },
              {
                quote:
                  '"Our old website took 8 seconds to load. Stephanie got it down to 1.6 seconds. Within a month, we saw a 40% increase in bookings and our Google ranking jumped from page 3 to page 1."',
                author: 'Sarah M.',
                business: 'Hillside Farm Stay, Martinborough',
                image: 'bg-sage-light',
              },
            ].map((testimonial, index) => (
              <div key={index} className="flex flex-col lg:flex-row gap-8 items-start">
                <div className={`${testimonial.image} w-48 h-48 rounded-2xl flex-shrink-0`}></div>
                <div className="flex-1">
                  <p className="text-lg text-charcoal leading-relaxed mb-4 italic font-serif">
                    {testimonial.quote}
                  </p>
                  <div>
                    <p className="font-bold text-charcoal">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.business}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-olive-darkest text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-5xl mb-8 font-bold">Ready to dominate local search?</h2>
          <p className="text-lg mb-10 opacity-90">
            Let's build your complete digital presence—fast websites, strong SEO, and content that keeps customers coming. Schedule your free consultation today.
          </p>
          <button className="bg-white text-olive-darkest px-10 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors">
            Get Started →
          </button>
        </div>
      </section>
    </div>
  );
}
