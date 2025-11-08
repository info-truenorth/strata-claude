import Button from '../components/common/Button';

export default function Services() {
  const services = [
    {
      id: 'website-design',
      title: 'Website Design & Development',
      subtitle: 'Your foundation layer: a fast, mobile-friendly website built for rural 4G',
      description: 'A custom website built specifically for your rural business. Not a template. Not a DIY builder site. A professional website optimized for the way your customers actually search and browse.',
      why: '71% of customers judge your business credibility by your website. If you don\'t have one, or if yours is slow and outdated, you\'re losing business to competitors who do it right. Your website is your 24/7 employee. It answers questions, showcases your work, and brings in enquiries while you sleep.',
      included: {
        foundation: [
          'Free 30-minute discovery call',
          'Custom mobile-first design',
          '3-7 pages (Home, About, Services, Contact, etc.)',
          'Contact form setup',
          'Google Maps integration',
          'Mobile-optimized images',
        ],
        performance: [
          'Loads in under 2 seconds on rural 4G',
          'Optimized for slow connections',
          'Modern, clean code (React + Tailwind)',
          'Fast hosting setup',
        ],
        visibility: [
          'Basic SEO setup',
          'Google Business Profile optimization',
          'Local search optimization',
          'Mobile search ready',
        ],
        training: [
          '1-hour training session',
          'How to update content yourself',
          'Plain English documentation',
          '30 days post-launch support',
        ],
      },
      timeline: '4-6 weeks from discovery call to launch',
      timelineDetails: [
        'Week 1: Discovery and planning',
        'Week 2-4: Design and development',
        'Week 5: Review, training, and launch',
        'Week 6: Post-launch support',
      ],
      results: [
        'Show up on Google when customers search for your business',
        'Reduce time answering basic questions (hours, services, location)',
        'Look professional compared to competitors',
        'Mobile-friendly experience that doesn\'t frustrate customers',
        'Foundation for future growth (email lists, booking systems, etc.)',
      ],
      pricing: 'Starting at $2,500 for a 3-5 page website',
      pricingDetails: [
        'Number of pages needed',
        'Complexity of features',
        'Content creation support',
        'Custom functionality',
      ],
      paymentOptions: [
        '50% deposit, 50% at launch',
        'Payment plans available for projects over $3,000',
      ],
    },
    {
      id: 'seo',
      title: 'SEO & Local Search Optimization',
      subtitle: 'Your visibility layer: show up when customers search for businesses like yours',
      description: 'SEO means "search engine optimization"—but let\'s use plain English. It\'s making sure your website shows up when people search on Google for what you offer. This service helps you rank higher in local searches like "plumber Greymouth" or "cafe near Waitomo" or "farm stay Wairarapa."',
      why: 'When someone searches "cafe near me" on Google, do you show up? If not, you\'re invisible. And invisible businesses don\'t get customers. 80% of local searches on mobile lead to a visit or call within 24 hours. If you\'re not showing up, that business is going to your competitors.',
      included: {
        foundation: [
          'Keyword research for your area',
          'Competitor analysis',
          'Google Business Profile setup/optimization',
          'Website content optimization',
        ],
        technical: [
          'Page speed optimization',
          'Mobile-friendly verification',
          'Local business schema markup',
          'Site structure improvements',
        ],
        content: [
          'Optimized page titles and descriptions',
          'Service/location page content',
          'Google Business posts (template provided)',
          'Local citation cleanup',
        ],
        reporting: [
          'Monthly ranking reports',
          'Google Analytics setup',
          'Plain English explanations of what the numbers mean',
        ],
      },
      timeline: 'Ongoing service (month-to-month, cancel anytime)',
      timelineDetails: [
        'Month 1: Setup, audit, and foundational work',
        'Month 2-3: Content optimization and citation building',
        'Month 4+: Monitoring, adjustments, and reporting',
        'Results typically visible within 2-3 months',
      ],
      results: [
        'Show up on first page of Google for local searches',
        'Increase in "found you on Google" customer mentions',
        'More phone calls and form enquiries',
        'Better visibility on Google Maps',
        'Trackable improvement in search rankings',
      ],
      pricing: '$400/month for ongoing SEO management',
      pricingAlternative: 'Or $1,200 one-time for foundational SEO setup (no ongoing management)',
      note: 'SEO isn\'t instant. It takes 2-3 months to see real results. Anyone promising overnight rankings is lying.',
    },
    {
      id: 'performance',
      title: 'Website Performance Optimization',
      subtitle: 'Your speed layer: turn a slow website into a fast one',
      description: 'Already have a website but it loads slowly? I can fix that. Performance optimization means making your existing website load faster—especially on rural internet and mobile devices. This service is for businesses who already have a website but it\'s frustrating customers with slow load times.',
      why: '53% of mobile users abandon a website that takes more than 3 seconds to load. If your website is slow, you\'re losing customers before they even see what you offer. Every second of delay costs you business. On rural 4G with patchy reception, speed isn\'t optional. It\'s everything.',
      included: {
        audit: [
          'Full performance audit',
          'Load time testing on 4G',
          'Identification of speed bottlenecks',
          'Report of what\'s slowing you down',
        ],
        optimization: [
          'Image compression and optimization',
          'Code cleanup and minification',
          'Caching setup',
          'Hosting optimization',
          'Mobile performance improvements',
        ],
        testing: [
          'Before/after speed comparison',
          'Testing on multiple devices',
          'Real-world rural 4G testing',
        ],
        documentation: [
          'What was changed and why',
          'How to maintain speed going forward',
          'Tips to avoid future slowdowns',
        ],
      },
      timeline: '1-2 weeks depending on complexity',
      timelineDetails: [
        'Week 1: Audit and optimization work',
        'Week 2: Testing, adjustments, and final review',
      ],
      results: [
        'Load time reduced to under 2 seconds (typical goal)',
        '30-50% improvement in load speed',
        'Better mobile experience',
        'Improved Google rankings (speed is a ranking factor)',
        'Fewer frustrated customers leaving before page loads',
      ],
      pricing: '$800 one-time for performance optimization',
      pricingDetails: [
        'Full audit and optimization',
        'Testing and verification',
        'Documentation and recommendations',
        '30 days post-optimization support',
      ],
    },
    {
      id: 'maintenance',
      title: 'Website Support & Maintenance',
      subtitle: 'Your maintenance layer: keep your website running smoothly long-term',
      description: 'Websites aren\'t "set and forget." They need regular updates, security patches, backups, and occasional fixes. This service keeps your website healthy and up-to-date without you worrying about it.',
      why: 'A website that breaks loses you business. Security vulnerabilities put your customers at risk. Outdated software slows things down. Regular maintenance prevents problems before they happen. It\'s like servicing your car—small investments prevent big breakdowns.',
      included: {
        monthly: [
          'Security updates and patches',
          'Software updates',
          'Weekly backups',
          'Uptime monitoring',
          'Broken link checks',
        ],
        support: [
          '2 hours of support per month',
          'Content updates (text, images, prices)',
          'Small fixes and tweaks',
          'Email/text support',
        ],
        priority: [
          'Issues fixed within 24 hours (weekdays)',
          'Emergency support for critical problems',
          'Direct line to me (no ticket system)',
        ],
      },
      timeline: 'Ongoing monthly service (cancel anytime, no contract)',
      timelineDetails: [
        'Work happens in the background',
        'You only hear from me if there\'s an issue or when I\'ve completed updates you requested',
      ],
      results: [
        'Website stays fast and secure',
        'No surprise "your site is down" moments',
        'Small updates handled quickly',
        'Peace of mind that someone\'s watching your site',
      ],
      pricing: '$150/month for ongoing support and maintenance',
      pricingDetails: [
        'All security and software updates',
        '2 hours of support/updates per month',
        'Weekly backups',
        'Priority support',
        'Additional hours: $75/hour if you need more than 2 hours in a month (rare)',
      ],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-primary-bg">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Services
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Building the layers your rural business needs to grow online
            </p>
            <p className="text-lg text-gray-700">
              Every business is different. A farm stay needs different layers than a plumber. A cafe needs different features than a tradesman. That's why I don't do one-size-fits-all packages. Here's what I offer. We'll talk through what makes sense for your business and build a custom plan that fits your budget.
            </p>
          </div>
        </div>
      </section>

      {/* Services List */}
      {services.map((service, index) => (
        <section
          key={service.id}
          className={`py-16 md:py-24 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
        >
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="max-w-4xl mx-auto">
              {/* Service Header */}
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                {service.title}
              </h2>
              <p className="text-lg text-gray-600 mb-8 italic">
                {service.subtitle}
              </p>

              {/* What It Is */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">What It Is</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>

              {/* Why It Matters */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Why It Matters</h3>
                <p className="text-gray-700 leading-relaxed">{service.why}</p>
              </div>

              {/* What's Included */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">What's Included</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {Object.entries(service.included).map(([category, items]) => (
                    <div key={category} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                      <h4 className="text-lg font-semibold text-primary mb-3 capitalize">
                        {category} Layer
                      </h4>
                      <ul className="space-y-2">
                        {items.map((item, idx) => (
                          <li key={idx} className="flex items-start">
                            <span className="text-primary mr-2 flex-shrink-0">✓</span>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Timeline</h3>
                <p className="text-lg font-semibold text-primary mb-3">{service.timeline}</p>
                <ul className="space-y-2">
                  {service.timelineDetails.map((detail, idx) => (
                    <li key={idx} className="text-gray-700">{detail}</li>
                  ))}
                </ul>
              </div>

              {/* Results */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Results You Can Expect</h3>
                <ul className="space-y-2">
                  {service.results.map((result, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-primary mr-2 flex-shrink-0">✓</span>
                      <span className="text-gray-700">{result}</span>
                    </li>
                  ))}
                </ul>
                {service.note && (
                  <p className="mt-4 text-gray-700 font-semibold">Note: {service.note}</p>
                )}
              </div>

              {/* Pricing */}
              <div className="bg-primary-bg p-6 rounded-lg">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Pricing</h3>
                <p className="text-2xl font-bold text-primary mb-4">{service.pricing}</p>
                {service.pricingAlternative && (
                  <p className="text-lg text-gray-700 mb-4">{service.pricingAlternative}</p>
                )}
                {service.pricingDetails && (
                  <>
                    <p className="text-gray-700 mb-2">
                      {service.pricingDetails.length > 2 ? 'Your final price depends on:' : 'Price includes:'}
                    </p>
                    <ul className="space-y-1 mb-4">
                      {service.pricingDetails.map((detail, idx) => (
                        <li key={idx} className="text-gray-600">- {detail}</li>
                      ))}
                    </ul>
                  </>
                )}
                {service.paymentOptions && (
                  <>
                    <p className="text-gray-700 mb-2 font-semibold">Payment options:</p>
                    <ul className="space-y-1">
                      {service.paymentOptions.map((option, idx) => (
                        <li key={idx} className="text-gray-600">- {option}</li>
                      ))}
                    </ul>
                    {service.id === 'website-design' && (
                      <p className="text-gray-600 mt-3 italic">
                        I'll give you an exact quote after our discovery call. No surprises.
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* CTA */}
              <div className="mt-8 text-center">
                <Button variant="primary" size="lg" href="/contact" className="bg-accent text-white hover:bg-accent/90">
                  {service.id === 'seo' ? 'Schedule Free SEO Audit →' :
                   service.id === 'performance' ? 'Get Your Free Performance Audit →' :
                   service.id === 'maintenance' ? 'Add Maintenance to My Website →' :
                   'Schedule Free Consultation →'}
                </Button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Final CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-lg mb-8 text-white/90 leading-relaxed">
              That's completely normal. Most rural business owners aren't sure whether they need a new website, SEO, performance work, or all of the above.
            </p>
            <p className="text-lg mb-8 text-white/90">
              Let's talk. I'll ask about your business, your current situation, and your goals. Then I'll recommend what actually makes sense for your budget—not just what costs the most.
            </p>
            <p className="text-lg mb-10 text-white/90">
              No pressure. No sales pitch. Just honest advice about what will help your business grow.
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
                See portfolio of rural business websites →
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
