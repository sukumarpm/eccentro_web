import BlogCard from '../components/BlogCard';

export default function Blog() {
  const posts = [
    {
      title: 'Introducing eccentro 2.0',
      description: 'Discover new features including enhanced community groups, improved search, and seamless vendor connections.',
      date: 'Jan 20, 2026',
      category: 'Product Update'
    },
    {
      title: 'Building Community in the Gulf',
      description: 'How thousands of Indians are using eccentro to stay connected and support each other abroad.',
      date: 'Jan 15, 2026',
      category: 'Community'
    },
    {
      title: 'Cloud Kitchen Success Stories',
      description: 'Meet the entrepreneurs turning their passion for cooking into thriving businesses on our platform.',
      date: 'Jan 10, 2026',
      category: 'Business'
    }
  ];

  return (
    <section id="blog" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-responsive">
        {/* Section Header - Mobile Optimized */}
        <div className="text-center mb-8 xs:mb-12 sm:mb-16">
          <h2 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4 xs:mb-6">
            Latest Updates
          </h2>
          <p className="text-base xs:text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4 xs:px-0">
            Stay informed with news, features, and community stories
          </p>
        </div>

        {/* Blog Grid - Fully Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xs:gap-8">
          {posts.map((post, index) => (
            <div key={index}>
              <BlogCard {...post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
