import React from 'react'

const About = () => {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Early Bird Hours',
      description: 'Open from 5:00 AM for the early risers. Perfect for your morning commute near Central Station.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      ),
      title: 'Made with Love',
      description: 'Every cup crafted with care. Our friendly staff remembers your regular order.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Mediterranean Flavours',
      description: 'Moroccan and Mediterranean inspired menu with halal options available.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Great Value',
      description: 'Large coffees at regular prices. Quality without breaking the bank.',
    },
  ]

  return (
    <section id="about" className="section-padding bg-cream-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-coffee-100/30 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div className="relative animate-on-scroll opacity-0 transition-all duration-700 translate-x-[-40px] [&.visible]:opacity-100 [&.visible]:translate-x-0">
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80"
                  alt="Barista pouring fresh coffee"
                  className="w-full h-full object-cover"
                />
                {/* Overlay for better contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/20 to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl max-w-xs animate-float">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-terracotta-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-7 h-7 text-terracotta-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-display text-2xl font-bold text-coffee-800">4.5</div>
                    <div className="font-body text-sm text-coffee-500">Customer Rating</div>
                  </div>
                </div>
              </div>

              {/* Decorative Circle */}
              <div className="absolute -top-8 -left-8 w-24 h-24 bg-olive-200/50 rounded-full blur-xl" />
            </div>
          </div>

          {/* Content Side */}
          <div className="animate-on-scroll opacity-0 transition-all duration-700 translate-x-[40px] [&.visible]:opacity-100 [&.visible]:translate-x-0">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-coffee-100 rounded-full mb-6">
              <span className="w-2 h-2 bg-coffee-500 rounded-full" />
              <span className="font-body text-sm font-medium text-coffee-700 tracking-wide uppercase">
                Our Story
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl md:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
              A Cozy Corner in 
              <span className="text-gradient"> Surry Hills</span>
            </h2>

            {/* Description */}
            <p className="font-body text-lg text-coffee-600 mb-8 leading-relaxed">
              Tucked away at 312 Elizabeth Street, just steps from Central Station, 
              Cupino Central Cafe has been serving the Surry Hills community with 
              exceptional coffee and heartwarming food. Our hole-in-the-wall charm 
              and friendly atmosphere make every visit feel like coming home.
            </p>

            <p className="font-body text-lg text-coffee-600 mb-10 leading-relaxed">
              Whether you're an early bird catching the 5 AM opening or stopping by 
              for a late-night snack on weekends, we're here to fuel your day with 
              the perfect brew and a smile.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="group p-5 rounded-2xl bg-white/50 border border-coffee-100 hover:bg-white hover:shadow-lg hover:border-coffee-200 transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-coffee-100 rounded-xl flex items-center justify-center text-coffee-600 mb-4 group-hover:bg-coffee-600 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-coffee-800 mb-2">
                    {feature.title}
                  </h3>
                  <p className="font-body text-sm text-coffee-500 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
