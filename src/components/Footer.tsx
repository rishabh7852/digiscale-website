import { Code2, Facebook, Twitter, Linkedin, Instagram, ArrowUp, MapPin, Mail, Phone,} from 'lucide-react';
import { motion } from 'framer-motion';



export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Motion variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const iconHover = { scale: 1.2, rotate: 10 };

  // Brand gradient colors for social icons
  const socialGradients = [
    'from-brand-yellow to-brand-orange',
    'from-brand-orange to-brand-amber',
    'from-brand-amber to-brand-coral',
    'from-brand-coral to-brand-red',
  ];

  const socialLinks = [
    { Icon: Facebook, gradient: 'from-brand-yellow to-brand-orange', url: 'https://facebook.com/yourpage' },
    { Icon: Twitter, gradient: 'from-brand-orange to-brand-amber', url: 'https://twitter.com/yourhandle' },
    { Icon: Linkedin, gradient: 'from-brand-amber to-brand-coral', url: 'https://www.linkedin.com/in/digiiscale-team-97206b376?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { Icon: Instagram, gradient: 'from-brand-coral to-brand-red', url: 'https://www.instagram.com/digii.scale?stkn=d3NlenJzZjJndXJ3' },
  ];

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand + About */}
          <motion.div
            className="lg:col-span-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            {/* <div className="flex items-center space-x-2 mb-6">
              <Code2 className="h-8 w-8 text-brand-yellow" />
              <span className="text-2xl font-bold">TechFlow</span>
            </div> */}
            <div className="w-20 mb-6">
              <img src='/images/logo/logo-white.png' className='w-full h-full object-cover' />
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              We are passionate about creating innovative software solutions that help businesses
              thrive in the digital age. Let's build the future together.
            </p>
            <div className="flex space-x-4">
              <div className="flex space-x-4">
                {socialLinks.map(({ Icon, gradient, url }, index) => (
                  <motion.a
                    key={index}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={iconHover}
                    className={`p-2 rounded-full bg-gradient-to-r ${gradient} hover:from-brand-red hover:to-brand-yellow transition-all duration-300`}
                    data-cursor-hover
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </motion.a>
                ))}
              </div>

            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-brand-yellow transition-colors" data-cursor-hover>Web Development</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-orange transition-colors" data-cursor-hover>Mobile Apps</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-amber transition-colors" data-cursor-hover>Cloud Solutions</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-coral transition-colors" data-cursor-hover>Consulting</a></li>
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-brand-yellow transition-colors" data-cursor-hover>About Us</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-brand-orange transition-colors" data-cursor-hover>Portfolio</a></li>
              <li><a href="#" className="text-gray-400 hover:text-brand-amber transition-colors" data-cursor-hover>Careers</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-brand-coral transition-colors" data-cursor-hover>Contact</a></li>
            </ul>
          </motion.div>

          {/* Address Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0, transition: { duration: 0.6 } }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-6">Contact & Address</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-brand-yellow" />
                New Delhi - 110001, India
              </li>
              <a href={`mailto:digiiscale277@gmail.com`} className='block'>
                <li className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-brand-orange" />
                  digiiscale277@gmail.com
                </li>
              </a>
              <a href={`tel:+918750515675`} className='block'>
                <li className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-brand-amber" />
                  +91 8750515675
                </li>
              </a>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1, transition: { duration: 0.8 } }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 text-sm">
            © 2025 TechFlow. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.2 }}
            className="mt-4 md:mt-0 p-2 bg-gradient-to-r from-brand-yellow to-brand-orange rounded-full hover:from-brand-red hover:to-brand-yellow transition-all duration-300"
            data-cursor-hover
          >
            <ArrowUp className="h-5 w-5 text-white" />
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
};