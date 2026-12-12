import { Users, Award, Coffee, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function About() {
  const stats = [
    { icon: Users, number: "50+", label: "Happy Clients", delay: 0 },
    { icon: Award, number: "100+", label: "Projects Completed", delay: 0.1 },
    { icon: Coffee, number: "1000+", label: "Cups of Coffee", delay: 0.2 },
    { icon: Heart, number: "5", label: "Years Experience", delay: 0.3 },
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-brand.yellow to-brand.orange rounded-full animate-float"></div>
        <div className="absolute bottom-32 left-20 w-24 h-24 bg-gradient-to-r from-brand.coral to-brand.red rounded-full animate-bounce-slow"></div>
      </div>

      <div className="custom_container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              About <span className="gradient_heading">TechFlow</span>
            </h2>
            <h4 className="text-3xl md:text-2xl font-bold text-gray-900 mb-8">
              ABOUT <span className="gradient_heading">DIGIISCALE</span>
            </h4>
            <p className="text-xl text-gray-600 mb-6 leading-relaxed">
              Digiiscale is a digital solutions agency focused on helping
              businesses establish, improve and grow their online presence. We combine creative design, modern web development and digital marketing strategies to deliver solutions that align with your business goals. 
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Whether you need a professional business website, a powerful
              eCommerce store, better search engine visibility or engaging
              digital marketing, we are here to help you move forward. Our goal
              is simple: to make digital solutions accessible, effective and
              valuable for businesses of all sizes.
            </p>

            {/* Tech stack badges (unchanged as per request) */}
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
               Graphic Design
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
                Wordpress Development
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              Shopify Development
              </span>
              <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
               Search Engine Optimization
              </span>
              <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              Google Ads
              </span>
                <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              HTML, CSS & JavaScript
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              Costume Web Development
              </span>
                <span className="px-4 py-2 bg-pink-100 text-pink-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              Brand shooting & Photography
              </span>
                <span className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300">
              Banner & Poster Design
              </span>
            </div>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              const { ref, inView } = useInView({
                triggerOnce: false,
                threshold: 0.2,
              });

              return (
                <motion.div
                  ref={ref}
                  key={stat.label}
                  className="text-center group cursor-pointer"
                  initial={{ opacity: 0, y: 50 }}
                  animate={
                    inView
                      ? {
                          opacity: 1,
                          y: 0,
                          transition: {
                            delay: stat.delay,
                            type: "spring",
                            stiffness: 120,
                            duration: 0.6,
                          },
                        }
                      : { opacity: 0, y: 50 }
                  }
                >
                  {/* Icon with hover animation */}
                  {/* Stat card icon with custom gradients */}
                  <div
                    className={`inline-flex p-4 rounded-2xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 animate-icon-bounce
    ${
      stat.label === "Happy Clients"
        ? "bg-gradient-to-r from-brand-yellow to-brand-orange"
        : stat.label === "Projects Completed"
          ? "bg-gradient-to-r from-brand-orange to-brand-amber"
          : stat.label === "Cups of Coffee"
            ? "bg-gradient-to-r from-brand-amber to-brand-coral"
            : "bg-gradient-to-r from-brand-coral to-brand-red"
    }`}
                  >
                    <Icon className="h-8 w-8 text-white group-hover:animate-pulse" />
                  </div>

                  <div className="text-3xl font-bold text-gray-900 mb-2 group-hover:text-brand.red transition-colors duration-300">
                    {stat.number}
                  </div>

                  <div className="text-gray-600 font-medium group-hover:text-brand.coral transition-colors duration-300">
                    {stat.label}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
