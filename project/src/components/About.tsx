import { Award, Shield, Zap, Headphones } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Cutting-edge processors and graphics for seamless multitasking and gaming.',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security features and robust build quality you can trust.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Handpicked selection from top manufacturers with rigorous quality checks.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Expert technical support and customer service whenever you need assistance.',
    },
  ];

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block backdrop-blur-xl bg-white/10 border border-white/20 rounded-full px-6 py-2">
            <span className="text-pink-400 text-sm font-medium">About Us</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold">
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Why Choose
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-400 to-sky-400 bg-clip-text text-transparent">
              TechLaptops
            </span>
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            We're committed to bringing you the finest computing experience with curated selections from the world's most trusted brands.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:border-pink-500/50"
              >
                {/* Icon with Glow */}
                <div className="mb-6 inline-flex p-4 bg-gradient-to-br from-pink-500/20 to-sky-500/20 rounded-xl group-hover:shadow-lg group-hover:shadow-pink-500/50 transition-all duration-300">
                  <Icon className="w-8 h-8 text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Mission Statement */}
        <div className="mt-16 backdrop-blur-xl bg-gradient-to-br from-pink-500/10 to-sky-500/10 border border-white/20 rounded-3xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white">Our Mission</h3>
            <p className="text-white/80 text-lg leading-relaxed">
              To empower individuals and businesses with cutting-edge technology that transforms the way they work, create, and connect. We believe in quality over quantity, offering only the best laptops that meet our rigorous standards for performance, design, and reliability.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
