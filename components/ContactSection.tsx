'use client';

import React, { useState } from 'react';
import { MessageCircle, Phone, Mail, MapPin, Navigation, ArrowRight, Clock, Send, UserCheck, Shield, Globe, Video } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Enhanced Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-blue-100 text-blue-800 rounded-full text-xs sm:text-sm font-semibold mb-4 sm:mb-6">
            <MessageCircle className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 bg-clip-text text-transparent px-4">
            Contact Us
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Ready to experience luxury? Our dedicated team is here to help you plan your perfect stay. Get in touch with us today!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Enhanced Contact Methods */}
          <div className="space-y-4 sm:space-y-5">
            {/* Main Contact Card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-2xl border border-white/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full -translate-y-8 translate-x-8 sm:-translate-y-10 sm:translate-x-10"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4 sm:mb-5">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-1.5 sm:p-2 mr-2 sm:mr-3">
                    <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900">Contact Information</h3>
                </div>
                
                <div className="space-y-2 sm:space-y-3">
                  {/* WhatsApp - Enhanced */}
                  <a 
                    href="https://wa.me/250796695560" 
                    className="group flex items-center p-2.5 sm:p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg hover:from-green-100 hover:to-emerald-100 transition-all duration-300 border border-green-200 hover:border-green-300 hover:shadow-lg transform hover:-translate-y-1"
                  >
                    <div className="bg-green-100 rounded-md p-2 sm:p-2.5 mr-3 sm:mr-4 group-hover:bg-green-200 transition-colors flex-shrink-0">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-gray-900">WhatsApp</div>
                      <div className="text-gray-600 text-xs sm:text-sm truncate">+250 796 695 560</div>
                    </div>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </a>
                  
                  {/* Email - Enhanced */}
                  <div className="group flex items-center p-2.5 sm:p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg hover:from-blue-100 hover:to-indigo-100 transition-all duration-300 border border-blue-200 hover:border-blue-300 hover:shadow-lg transform hover:-translate-y-1 cursor-pointer">
                    <div className="bg-blue-100 rounded-md p-2 sm:p-2.5 mr-3 sm:mr-4 group-hover:bg-blue-200 transition-colors flex-shrink-0">
                      <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600 text-xs sm:text-sm truncate">info@gilgalresidence.com</div>
                    </div>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </div>
                  
                  {/* Phone - Enhanced */}
                  <div className="group flex items-center p-2.5 sm:p-3 bg-gradient-to-r from-gray-50 to-slate-50 rounded-lg hover:from-gray-100 hover:to-slate-100 transition-all duration-300 border border-gray-200 hover:border-gray-300 hover:shadow-lg transform hover:-translate-y-1 cursor-pointer">
                    <div className="bg-gray-100 rounded-md p-2 sm:p-2.5 mr-3 sm:mr-4 group-hover:bg-gray-200 transition-colors flex-shrink-0">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-gray-900">Phone</div>
                      <div className="text-gray-600 text-xs sm:text-sm">+250 796 695 560</div>
                    </div>
                    <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4 text-gray-600 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </div>
                  
                  {/* Address - Enhanced */}
                  <div className="group flex items-center p-2.5 sm:p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:from-purple-100 hover:to-pink-100 transition-all duration-300 border border-purple-200 hover:border-purple-300 hover:shadow-lg transform hover:-translate-y-1 cursor-pointer">
                    <div className="bg-purple-100 rounded-md p-2 sm:p-2.5 mr-3 sm:mr-4 group-hover:bg-purple-200 transition-colors flex-shrink-0">
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm sm:text-base font-semibold text-gray-900">Address</div>
                      <div className="text-gray-600 text-xs sm:text-sm">Kigali, Rwanda</div>
                    </div>
                    <Navigation className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 group-hover:scale-110 transition-transform flex-shrink-0" />
                  </div>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-4 sm:p-5 text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-3 sm:mb-4">
                  <Clock className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
                  <h4 className="text-base sm:text-lg font-bold">Business Hours</h4>
                </div>
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100 text-xs sm:text-sm">Monday - Friday</span>
                    <span className="font-semibold text-xs sm:text-sm">9:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100 text-xs sm:text-sm">Saturday</span>
                    <span className="font-semibold text-xs sm:text-sm">10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-100 text-xs sm:text-sm">Sunday</span>
                    <span className="font-semibold text-xs sm:text-sm">11:00 AM - 5:00 PM</span>
                  </div>
                  <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-white/20">
                    <div className="flex items-center text-green-300">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-300 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-medium">24/7 Emergency Support</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Contact Form */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-green-100 to-blue-100 rounded-full -translate-y-12 -translate-x-12 sm:-translate-y-16 sm:-translate-x-16"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6 sm:mb-8">
                <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-full p-2 sm:p-3 mr-3 sm:mr-4">
                  <Send className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Send us a Message</h3>
              </div>
              
              <form onSubmit={handleContactSubmit} className="space-y-4 sm:space-y-6">
                {/* Name Field */}
                <div className="group">
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      className="w-full px-3 py-3 sm:px-4 sm:py-4 pl-10 sm:pl-12 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm text-sm sm:text-base"
                      placeholder="Enter your full name"
                      required
                    />
                    <UserCheck className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                </div>
                
                {/* Email Field */}
                <div className="group">
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      className="w-full px-3 py-3 sm:px-4 sm:py-4 pl-10 sm:pl-12 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm text-sm sm:text-base"
                      placeholder="Enter your email address"
                      required
                    />
                    <Mail className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                </div>
                
                {/* Message Field */}
                <div className="group">
                  <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Message</label>
                  <div className="relative">
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      rows={4}
                      className="w-full px-3 py-3 sm:px-4 sm:py-4 pl-10 sm:pl-12 border-2 border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white/50 backdrop-blur-sm resize-none text-sm sm:text-base"
                      placeholder="Tell us about your requirements..."
                      required
                    />
                    <MessageCircle className="absolute left-3 sm:left-4 top-4 sm:top-6 h-4 w-4 sm:h-5 sm:w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                  </div>
                </div>
                
                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base lg:text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center group/btn"
                >
                  <Send className="h-4 w-4 sm:h-5 sm:w-5 mr-2 group-hover/btn:scale-110 transition-transform" />
                  Send Message
                </button>
              </form>

              {/* Trust Indicators */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm text-gray-500 gap-2">
                  <div className="flex items-center">
                    <Shield className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-green-500" />
                    <span>Secure & Private</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-blue-500" />
                    <span>Response within 2 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Contact Options */}
        <div className="mt-12 sm:mt-16 lg:mt-20">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-8 sm:p-10 lg:p-12 shadow-2xl border border-white/20">
            <div className="text-center mb-8 sm:mb-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">Other Ways to Connect</h3>
              <p className="text-sm sm:text-base lg:text-lg text-gray-600">Choose the communication method that works best for you</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Social Media */}
              <div className="text-center group">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl sm:rounded-2xl p-6 sm:p-8 mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                  <Globe className="h-10 w-10 sm:h-12 sm:w-12 text-blue-600 mx-auto mb-3 sm:mb-4" />
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Social Media</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">Follow us for updates and special offers</p>
                  <div className="flex justify-center space-x-2 sm:space-x-4">
                    <a href="#" className="bg-blue-600 text-white p-2 sm:p-3 rounded-lg hover:bg-blue-700 transition-colors">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                      </svg>
                    </a>
                    <a href="#" className="bg-pink-600 text-white p-2 sm:p-3 rounded-lg hover:bg-pink-700 transition-colors">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001.012.001z"/>
                      </svg>
                    </a>
                    <a href="#" className="bg-blue-500 text-white p-2 sm:p-3 rounded-lg hover:bg-blue-600 transition-colors">
                      <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Live Chat */}
              <div className="text-center group">
                <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl sm:rounded-2xl p-6 sm:p-8 mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                  <MessageCircle className="h-10 w-10 sm:h-12 sm:w-12 text-green-600 mx-auto mb-3 sm:mb-4" />
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Live Chat</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">Chat with our support team instantly</p>
                  <button className="bg-green-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold text-xs sm:text-sm">
                    Start Chat
                  </button>
                </div>
              </div>

              {/* Video Call */}
              <div className="text-center group">
                <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl sm:rounded-2xl p-6 sm:p-8 mb-4 sm:mb-6 group-hover:scale-105 transition-transform duration-200">
                  <Video className="h-10 w-10 sm:h-12 sm:w-12 text-purple-600 mx-auto mb-3 sm:mb-4" />
                  <h4 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Video Call</h4>
                  <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4">Schedule a virtual property tour</p>
                  <button className="bg-purple-600 text-white px-4 py-2 sm:px-6 sm:py-3 rounded-lg hover:bg-purple-700 transition-colors font-semibold text-xs sm:text-sm">
                    Book Tour
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
