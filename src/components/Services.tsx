import React from 'react';
import { Code, Smartphone, Cloud, Database, Shield, Zap, Share2, Palette, Wrench, PanelsTopLeft } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function Services() {
  const services = [
    { 
      icon: Code, 
      title: 'Wordpress', 
      description: 'Custom web applications built with modern technologies and best practices', 
      color: 'from-brand-red to-brand-amber', 
      delay: 0 
    },
    { 
      icon: Code, 
      title: 'Custom Website Development', 
      description: 'Unique and fully customized websites designed to match your brand identity and business goals.', 
      color: 'from-brand-orange to-brand-yellow', 
      delay: 0.1 
    },
    { 
      icon: Smartphone, 
      title: 'Social Media Management', 
      description: 'Build your online presence with engaging content, creative posts and consistent social media management.', 
      color: 'from-brand-coral to-brand-orange', 
      delay: 0.2 
    },
    { 
      icon: Database, 
      title: 'Website Redesign', 
      description: 'Transform your existing website with modern layouts, improved user experience and responsive design.', 
      color: 'from-brand-amber to-brand-red', 
      delay: 0.3 
    },
    { 
      icon: Shield, 
      title: 'Web Hosting Services', 
      description: 'Reliable hosting solutions to keep your website secure, accessible and running smoothly.', 
      color: 'from-brand-red to-brand-coral', 
      delay: 0.4 
    },
    { 
      icon: 	Palette, 
      title: 'Graphic Design & Branding', 
      description: 'Make your brand stand out with professional logos, social media creatives, banners, promotional graphics and marketing designs.', 
      color: 'from-brand-yellow to-brand-orange', 
      delay: 0.5 
    },
     { 
      icon: Share2, 
      title: 'Google Ads & PPC Management', 
      description: 'Reach potential customers through targeted Google Ads campaigns designed to increase website traffic, leads and business opportunities.', 
      color: 'from-brand-yellow to-brand-orange', 
      delay: 0.5 
    }, { 
      icon: Wrench, 
      title: 'Website Maintenance & Support', 
      description: 'Keep your website secure, updated and running smoothly with regular maintenance, backups, bug fixes and technical support.',
      color: 'from-brand-yellow to-brand-orange', 
      delay: 0.5 
    }, { 
      icon: 	PanelsTopLeft, 
      title: 'Landing Page Design', 
      description: 'Create high-converting landing pages for your products, services and advertising campaigns with engaging layouts and clear calls to action.', 
      color: 'from-brand-yellow to-brand-orange', 
      delay: 0.5 
    },
  ];

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom, duration: 0.6, type: 'spring', stiffness: 100 },
    }),
  };

  return (
    <section id="services" className="py-20 bg-gray-50 relative overflow-hidden">
      <div className="custom_container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="gradient_heading">Services</span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive software solutions tailored to your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

            return (
              <motion.div
                ref={ref}
                key={service.title}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl cursor-pointer overflow-hidden"
                custom={service.delay}
                variants={cardVariants}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
              >
                {/* Card gradient hover overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-2xl`}></div>

                {/* Icon */}
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${service.color} mb-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-icon-float`}>
                  <Icon className="h-8 w-8 text-white group-hover:animate-pulse" />
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-brand-red transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </p>

                <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700`}></div>

                {/* Hover glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${service.color} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`}></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};