import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Portfolio() {
 const projects = [
  {
    id: 1,
    title: 'Business Website Design',
    description:
      'Modern, responsive and SEO-friendly business website designed to build brand credibility and generate more customer inquiries.',
    image: '../public/images/website-design-software-provide-snugly-template-online-retail-business_31965-685939.jpg',
    tags: ['WordPress', 'Elementor', 'Responsive Design', 'UI/UX'],
    gradient: 'from-brand-yellow to-brand-orange',
    delay: 0,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 2,
    title: 'E-Commerce Website Development',
    description:
      'A professional online shopping experience with modern product layouts, smooth navigation and conversion-focused design.',
    image: '../public/images/discount-shopping-season-with-sale_23-2150165932.jpg',
    tags: ['Shopify', 'WooCommerce', 'E-Commerce', 'Web Design'],
    gradient: 'from-brand-orange to-brand-amber',
    delay: 0.1,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 3,
    title: 'Digital Marketing',
    description:
      'Digital marketing solutions focused on building brand awareness, engaging target audiences, generating quality leads and driving business growth across digital platforms.',
    image: '../public/images/digital-marketing-with-icons-business-people_53876-94833.jpg',
    tags: ['Social Media Management', 'Brand Photography & Shoots', 'Graphic Design & Branding', 'Google Search Console'],
    gradient: 'from-brand-amber to-brand-coral',
    delay: 0.2,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 4,
    title: 'Google Ads & PPC Management',
    description:
      'Data-driven Google Ads campaigns designed to reach the right audience, generate quality leads and maximize advertising ROI.',
    image: '../public/images/seo-concept-men-use-smartphones-with-laptops-seo-icon-analysis-seo-search-engine-optimization_1126722-14449.jpg',
    tags: ['Google Ads', 'PPC Campaigns', 'Lead Generation', 'Conversion Tracking'],
    gradient: 'from-brand-coral to-brand-red',
    delay: 0.3,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 5,
    title: 'Social Media Marketing',
    description:
      'Creative social media strategies and engaging content designed to strengthen brand awareness, increase engagement and grow your audience.',
    image: '../public/images/social-media-marketing-concept-marketing-with-applications_776674-1062105.jpg',
    tags: ['Instagram', 'Facebook', 'Content Strategy', 'Social Media'],
    gradient: 'from-brand-red to-brand-yellow',
    delay: 0.4,
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: 6,
    title: 'Graphic Design & Branding',
    description:
      'Creative branding and visual design solutions that communicate your brand identity through professional and impactful graphics.',
    image: '../public/images/marketing-strategy-planning-strategy-concept_53876-42950.jpg',
    tags: ['Brand Identity', 'Graphic Design', 'Canva', 'Photoshop', 'YouTube Thumbnail Design'],
    gradient: 'from-brand-yellow to-brand-coral',
    delay: 0.5,
    liveUrl: '#',
    githubUrl: '#'
  }
];

  return (
    <section id="portfolio" className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-16 left-16 w-28 h-28 bg-gradient-to-r from-brand-orange to-brand-amber rounded-full animate-float"></div>
        <div className="absolute bottom-24 right-24 w-20 h-20 bg-gradient-to-r from-brand-coral to-brand-red rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-gradient-to-r from-brand-yellow to-brand-orange rounded-full animate-pulse-slow"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="gradient_heading">Portfolio</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover some of our recent projects and success stories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.01 });

            return (
              <motion.div
                ref={ref}
                key={project.id}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-6 hover:rotate-2"
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0, transition: { delay: project.delay, type: 'spring', stiffness: 120, duration: 0.6 } } : { opacity: 0, y: 50 }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-3"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-90 transition-all duration-700 flex items-center justify-center`}>
                    <div className={`flex space-x-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 text-white`}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full backdrop-blur-sm hover:scale-110 transition-all duration-300 bg-white/20 hover:bg-white/30"
                        data-cursor-hover
                      >
                        <ExternalLink className="h-6 w-6 text-black animate-pulse" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full backdrop-blur-sm hover:scale-110 transition-all duration-300 bg-white/20 hover:bg-white/30"
                        style={{ animationDelay: '0.1s' }}
                        data-cursor-hover
                      >
                        <Github className="h-6 w-6 text-black animate-pulse" />
                      </a>
                    </div>

                  </div>

                  <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-700 -z-10`}></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-brand-red transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full group-hover:bg-brand-yellow group-hover:text-gray-900 hover:scale-105 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
