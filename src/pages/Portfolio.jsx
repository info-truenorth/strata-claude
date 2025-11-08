import Button from '../components/common/Button';
import Icon from '../components/Icon';

export default function Portfolio() {
  const caseStudies = [
    {
      id: 'millcafe',
      title: 'The Mill Cafe - Local Search Success',
      category: 'Hospitality',
      location: 'Otorohanga',
      challenge: 'Cafe was losing customers to competitors with better online visibility. Google search showed Starbucks and chain cafes, not local options.',
      solution: 'Built fast, mobile-friendly website with local SEO optimization. Optimized Google Business Profile. Created content targeting local keywords.',
      results: [
        '3-4 enquiries per week (up from zero)',
        'Now ranks #1 for "cafe Otorohanga" on Google',
        '40% of new customers say "found you on Google"',
        'Website loads in 1.4 seconds on 4G'
      ],
      metrics: { ranking: '#1 Local', traffic: '+320%', enquiries: '+400%' },
      service: 'Website Design & SEO'
    },
    {
      id: 'farmstay',
      title: 'Hillside Farm Stay - Performance Overhaul',
      category: 'Tourism',
      location: 'Martinborough',
      challenge: 'Website was 8 seconds slow on mobile. Visitors were bouncing. Lost bookings to faster competitor sites.',
      solution: 'Complete performance optimization. Removed bloated code, compressed images, upgraded hosting. Rebuilt with modern tech.',
      results: [
        'Load time reduced to 1.6 seconds (80% faster)',
        '40% increase in bookings within first month',
        'Mobile experience transformed',
        'Improved from page 3 to page 1 on Google (speed helps rankings)'
      ],
      metrics: { speedImprovement: '-80%', bookingIncrease: '+40%', conversion: '+28%' },
      service: 'Performance Optimization'
    },
    {
      id: 'plumbing',
      title: 'Fletcher Plumbing - From Zero to Hero Online',
      category: 'Trades',
      location: 'Greymouth',
      challenge: 'Local plumber had no website. Customers had to call around. Lost jobs to plumbers with better online presence.',
      solution: 'Built professional website from scratch. Service pages, portfolio, contact form. SEO setup for "plumber Greymouth".',
      results: [
        'First website ever (went from invisible to visible)',
        'Now averages 2-3 job enquiries per week online',
        'Ranks #2 for "plumber Greymouth" searches',
        'Established professional credibility with customers'
      ],
      metrics: { visibility: 'Invisible→Visible', enquiries: '0→15/month', clientSatisfaction: '100%' },
      service: 'Website Design & SEO'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary via-primary-bg to-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-10 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl" />
        </div>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/50 to-gray-900/40"></div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Portfolio
            </h1>
            <p className="text-xl text-white mb-6">
              Real websites for real rural businesses. Real results.
            </p>
            <p className="text-lg text-white/95">
              Every project shown here is a business that increased visibility, enquiries, and revenue by getting their website right.
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="space-y-20">
            {caseStudies.map((study, index) => (
              <div
                key={study.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'md:grid-cols-2' : ''
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary-bg text-primary text-xs font-semibold rounded-full mb-2">
                      {study.category}
                    </span>
                    <span className="inline-block px-3 py-1 bg-secondary-bg text-secondary text-xs font-semibold rounded-full mb-2 ml-2">
                      {study.location}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {study.title}
                  </h2>

                  <div className="space-y-6 mb-8">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">The Challenge</h3>
                      <p className="text-gray-600 leading-relaxed">{study.challenge}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Solution</h3>
                      <p className="text-gray-600 leading-relaxed">{study.solution}</p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Results</h3>
                      <ul className="space-y-2">
                        {study.results.map((result, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-gray-600">
                            <Icon name="check" size="md" className="text-accent flex-shrink-0 mt-0.5" />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button variant="primary" href="/contact">
                    Get Similar Results for Your Business
                  </Button>
                </div>

                {/* Metrics Visual */}
                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="bg-gradient-to-br from-primary-bg to-secondary-bg p-8 rounded-lg shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-8 text-center">
                      By The Numbers
                    </h3>
                    <div className="space-y-6">
                      {Object.entries(study.metrics).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                            {value}
                          </div>
                          <p className="text-sm text-gray-700 capitalize">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What These Results Teach Us */}
      <section className="py-16 md:py-24 bg-secondary-bg">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              What These Results Tell Us
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Icon name="fast" size="lg" className="text-primary mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Speed Matters</h3>
                <p className="text-gray-600 text-sm">
                  Every site we build loads in under 2 seconds on 4G. This alone has driven booking increases and improved rankings.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Icon name="search" size="lg" className="text-primary mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Visibility = Business</h3>
                <p className="text-gray-600 text-sm">
                  Being found on Google changes everything. Most rural businesses aren't even visible online yet.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <Icon name="growth" size="lg" className="text-primary mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Results Are Measurable</h3>
                <p className="text-gray-600 text-sm">
                  Website improvements directly translate to more enquiries, more bookings, and more revenue.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Build Your Success Story?
            </h2>
            <p className="text-lg text-white/90 mb-10 leading-relaxed">
              These aren't exceptional results. These are what typically happens when rural businesses finally get a fast, properly optimized website and SEO.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="ghost"
                size="lg"
                href="/contact"
                className="bg-white text-primary hover:bg-gray-100"
              >
                Start Your Project
              </Button>
              <Button
                variant="outline"
                size="lg"
                href="/services"
                className="border-2 border-white text-white hover:bg-white/20"
              >
                See All Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
