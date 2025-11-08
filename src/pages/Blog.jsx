export default function Blog() {
  const blogPosts = [
    {
      title: '5 Reasons Your Rural Business Needs a Fast Website',
      excerpt: 'Discover why website speed matters more than ever for rural businesses competing online...',
      date: 'November 2025',
      category: 'Performance',
      readTime: '5 min read',
    },
    {
      title: 'SEO for Rural Businesses: A Plain English Guide',
      excerpt: 'Learn the basics of SEO without the jargon. We break down what really matters for local search...',
      date: 'November 2025',
      category: 'SEO',
      readTime: '7 min read',
    },
    {
      title: 'How to Choose a Web Designer for Your Rural Business',
      excerpt: 'Not all web designers understand rural challenges. Here\'s what to look for when hiring...',
      date: 'November 2025',
      category: 'Business',
      readTime: '6 min read',
    },
  ];

  return (
    <div>
      <section className="section bg-gradient-to-b from-white to-primary-bg">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Blog & Resources
            </h1>
            <p className="text-xl text-gray-600">
              Practical advice for rural businesses building their online presence.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={index} className="card group cursor-pointer">
                <div className="inline-block bg-primary-bg text-primary px-3 py-1 rounded-full text-sm font-medium mb-3">
                  {post.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 text-lg">
              More blog posts coming soon! Subscribe to stay updated.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-primary text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Website Tips in Your Inbox
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Join rural business owners getting practical advice every month.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="bg-white text-primary px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
