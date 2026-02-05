import { Laptop, Facebook, Twitter, Instagram, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const footerLinks = {
    products: [
      { label: 'Gaming Laptops', href: '#' },
      { label: 'Business Laptops', href: '#' },
      { label: 'Student Laptops', href: '#' },
      { label: 'Ultrabooks', href: '#' },
    ],
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#contact' },
    ],
    support: [
      { label: 'Help Center', href: '#' },
      { label: 'Warranty', href: '#' },
      { label: 'Shipping', href: '#' },
      { label: 'Returns', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Disclaimer', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="relative px-4 py-16 mt-20">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-8 md:p-12">
          {/* Top Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-pink-500 to-sky-500 rounded-xl shadow-lg shadow-pink-500/50">
                  <Laptop className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
                  TechLaptops
                </span>
              </div>
              <p className="text-white/70 leading-relaxed">
                Your trusted destination for premium laptops and cutting-edge technology. Empowering your digital lifestyle since 2024.
              </p>
              {/* Social Links */}
              <div className="flex space-x-3 pt-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className="p-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl hover:bg-gradient-to-r hover:from-pink-500 hover:to-sky-500 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/50 group"
                    >
                      <Icon className="w-5 h-5 text-white/70 group-hover:text-white" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Products */}
            <div>
              <h3 className="text-white font-bold mb-4">Products</h3>
              <ul className="space-y-2">
                {footerLinks.products.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-pink-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-white font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-pink-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-white font-bold mb-4">Support</h3>
              <ul className="space-y-2">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-pink-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-white font-bold mb-4">Legal</h3>
              <ul className="space-y-2">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="text-white/70 hover:text-pink-400 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="backdrop-blur-xl bg-gradient-to-br from-pink-500/10 to-sky-500/10 border border-white/20 rounded-2xl p-6 mb-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <Mail className="w-6 h-6 text-pink-400" />
                <div>
                  <h3 className="text-white font-bold">Subscribe to our newsletter</h3>
                  <p className="text-white/70 text-sm">Get the latest deals and tech news</p>
                </div>
              </div>
              <div className="flex w-full md:w-auto gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-64 px-4 py-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:border-pink-500 transition-colors"
                />
                <button className="px-6 py-3 bg-gradient-to-r from-pink-500 to-sky-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/70 text-sm">
              <p className="flex items-center gap-2">
                Made with <Heart className="w-4 h-4 text-pink-400 fill-pink-400" /> by TechLaptops Team
              </p>
              <p>&copy; 2024 TechLaptops. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
