import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setIsSubmitted(true);
  //   setTimeout(() => setIsSubmitted(false), 3000);
  // };


const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const response = await emailjs.send(
      'service_rtdmfdq',
      'template_c8mgyg4',
      {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email,
      },
      'e_rSm-4fl3I_AvXXO'
    );

    console.log('Email sent successfully:', response);

    setIsSubmitted(true);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });

    setTimeout(() => setIsSubmitted(false), 3000);

  } catch (error: any) {
    console.error('EmailJS Error Details:', error);

    alert(
      `Email Error: ${error?.text || error?.message || JSON.stringify(error)}`
    );
  }
};



  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    { icon: Mail, title: 'Email', content: 'digiiscale277@gmail.com', gradient: 'from-brand-yellow to-brand-orange' },
    { icon: Phone, title: 'Phone', content: '+91 8750515675', gradient: 'from-brand-orange to-brand-amber' },
    { icon: MapPin, title: 'Location', content: ' New Delhi - 110001, India', gradient: 'from-brand-coral to-brand-red' }
  ];

  return (
    <section id="contact" className="py-20 bg-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-brand-yellow to-brand-orange rounded-full animate-float"></div>
        <div className="absolute -bottom-6 right-32 w-24 h-24 bg-gradient-to-r from-brand-amber to-brand-coral rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-gradient-to-r from-brand-red to-brand-yellow rounded-full animate-pulse-slow"></div>
      </div>

      <div className="custom_container relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Get in <span className="gradient_heading">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to start your next project? Let's discuss how we can help bring your ideas to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });

                return (
                  <motion.div
                    ref={ref}
                    key={info.title}
                    className="flex items-center group cursor-pointer w-fit"
                    initial={{ opacity: 0, y: 50 }}
                    animate={inView ? { opacity: 1, y: 0, transition: { delay: index * 0.2, type: 'spring', stiffness: 120, duration: 0.5 } } : { opacity: 0, y: 50 }}
                  >
                    <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${info.gradient} mr-4 transition-all duration-500`}>
                      <Icon className="h-6 w-6 text-white group-hover:animate-bounce" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-brand-red transition-colors duration-300">{info.title}</h4>
                      <p className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{info.content}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Features */}
            <div className="mt-12">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Why Choose Us?</h4>
              <ul className="space-y-3">
                {['Expert development team', '24/7 support and maintenance', 'Agile development process', 'Competitive pricing'].map((feature, idx) => {
                  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.2 });
                  return (
                    <motion.li
                      key={feature}
                      ref={ref}
                      className="flex items-center"
                      initial={{ opacity: 0, x: -50 }}
                      animate={inView ? { opacity: 1, x: 0, transition: { delay: 0.6 + idx * 0.1, type: 'spring', stiffness: 120, duration: 0.5 } } : { opacity: 0, x: -50 }}
                    >
                      <CheckCircle className="h-5 w-5 text-brand-coral mr-3 animate-pulse" />
                      {feature}
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ type: 'spring', stiffness: 120, duration: 0.6 }}
              className="bg-gray-50 rounded-2xl p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-yellow focus:border-transparent focus:scale-105 transition-all duration-300"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-orange focus:border-transparent focus:scale-105 transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-amber focus:border-transparent focus:scale-105 transition-all duration-300"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-coral focus:border-transparent focus:scale-105 transition-all duration-300 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full py-3 px-6 font-semibold rounded-lg transition-all duration-500 transform hover:scale-95 hover:shadow-2xl ${isSubmitted
                    ? 'bg-brand-green text-white animate-success-pulse'
                    : 'bg-gradient-to-r from-brand-yellow to-brand-orange text-white hover:from-brand-amber hover:to-brand-coral animate-gradient'
                    }`}
                  data-cursor-hover
                >
                  <div className="flex items-center justify-center">
                    {isSubmitted ? (
                      <>
                        <CheckCircle className="h-5 w-5 mr-2 animate-bounce" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform" />
                        Send Message
                      </>
                    )}
                  </div>
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};