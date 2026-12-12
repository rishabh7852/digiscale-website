import { ArrowRight, Sparkles, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import HeroBanner from '/images/banner.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex justify-center overflow-hidden
                 bg-gradient-[135deg] from-brand-yellow/90 via-brand-orange/90 to-brand-coral/90
                 bg-blend-soft-light before:absolute before:inset-0 before:bg-gradient-radial 
                 before:from-white/5 before:via-transparent before:to-transparent before:pointer-events-none"
    >
      <div className="custom_container relative z-10">
        {/* Background Circles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-brand-orange/20 rounded-full animate-float"></div>
          <div
            className="absolute top-3/4 right-1/4 w-24 h-24 bg-brand-red/20 rounded-full animate-bounce-slow"
            style={{ animationDelay: '1s' }}
          ></div>
          <div
            className="absolute bottom-1/4 left-1/3 w-16 h-16 bg-brand-amber/20 rounded-full animate-pulse-slow"
            style={{ animationDelay: '2s' }}
          ></div>
          <div className="absolute top-1/2 right-1/3 w-20 h-20 bg-brand-coral/15 rounded-full animate-spin-slow"></div>
          <div
            className="absolute bottom-1/3 right-1/4 w-28 h-28 bg-brand-yellow/10 rounded-full animate-float"
            style={{ animationDelay: '3s' }}
          ></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-2 h-2 rounded-full animate-float-random ${
                i % 3 === 0
                  ? 'bg-brand-yellow/40'
                  : i % 3 === 1
                  ? 'bg-brand-orange/40'
                  : 'bg-brand-red/40'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between mt-32 lg:mt-12 gap-12">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center lg:text-left lg:max-w-xl space-y-6"
          >
            <h1 className="text-4xl lg:text-6xl font-extrabold text-transparent bg-clip-text 
                           bg-gradient-to-r from-brand-red via-brand-amber to-brand-yellow animate-text-shimmer">
             Build Your Digital Presence. <br /> Grow Your Busines{' '}
              <Sparkles className="inline-block ml-2 text-brand-yellow animate-bounce" />
            </h1>
            <p className="text-lg lg:text-lg" >
              We create professional websites, powerful eCommerce stores and result-driven digital marketing solutions that help businesses build their online presence, reach more customers and grow faster.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
              {/* Filled Gradient Button */}
              <motion.a href="/#contact"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="filled_gradient_bth">
                Get Started <ArrowRight />
              </motion.a>

              {/* Outline Button */}
              <motion.a href="/#services"
 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="outline_btn"
              >
                <PlayCircle className="w-5 h-5" />
                 Explore Our Services
              </motion.a>
            </div>
          </motion.div>

          {/* Hero Banner Image */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="relative w-80 sm:w-96 h-80 sm:h-96 lg:w-[500px] lg:h-[500px] flex-shrink-0"
          >
            <div className="absolute inset-0 rounded-[50%_40%_60%_50%] overflow-hidden shadow-2xl animate-hero-image-float">
              <img src={HeroBanner} className="h-full w-full object-cover" alt="Hero Banner" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
