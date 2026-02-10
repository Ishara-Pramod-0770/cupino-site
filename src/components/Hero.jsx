import React, { useEffect, useState, Suspense } from 'react'
import CoffeeCup3D from './CoffeeCup3D'

const Hero = () => {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setLoaded(true)
  }, [])

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-pattern bg-gradient-to-br from-cream-50 via-cream-100 to-coffee-100"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Coffee Beans */}
        <div 
          className={`absolute top-20 left-10 w-8 h-12 bg-coffee-800 rounded-full opacity-20 transition-all duration-1000 ${
            loaded ? 'animate-float' : 'opacity-0'
          }`}
          style={{ animationDelay: '0s' }}
        />
        <div 
          className={`absolute top-40 right-20 w-6 h-9 bg-coffee-700 rounded-full opacity-15 transition-all duration-1000 ${
            loaded ? 'animate-float' : 'opacity-0'
          }`}
          style={{ animationDelay: '1s' }}
        />
        <div 
          className={`absolute bottom-40 left-1/4 w-5 h-7 bg-coffee-600 rounded-full opacity-10 transition-all duration-1000 ${
            loaded ? 'animate-float' : 'opacity-0'
          }`}
          style={{ animationDelay: '2s' }}
        />
        <div 
          className={`absolute bottom-60 right-1/3 w-7 h-10 bg-terracotta-600 rounded-full opacity-15 transition-all duration-1000 ${
            loaded ? 'animate-float' : 'opacity-0'
          }`}
          style={{ animationDelay: '1.5s' }}
        />
        
        {/* Large Decorative Circle */}
        <div 
          className={`absolute -right-40 -top-40 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-coffee-200/30 to-transparent transition-all duration-1500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        />
        <div 
          className={`absolute -left-20 -bottom-20 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-terracotta-200/20 to-transparent transition-all duration-1500 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
          style={{ transitionDelay: '300ms' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-coffee-200/50 mb-8 transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-2 h-2 bg-terracotta-500 rounded-full animate-pulse" />
              <span className="text-sm font-body font-medium text-coffee-700">
                Open from 5:00 AM
              </span>
            </div>

            {/* Main Heading */}
            <h1 
              className={`font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '100ms' }}
            >
              <span className="text-coffee-900">Your Daily</span>
              <br />
              <span className="text-gradient">Coffee Escape</span>
            </h1>

            {/* Subheading */}
            <p 
              className={`font-body text-lg md:text-xl text-coffee-600 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Nestled in the heart of Surry Hills, Cupino Central Cafe brings you 
              artisanal coffee and Mediterranean flavours in a cozy, welcoming space.
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '300ms' }}
            >
              <a href="#menu" className="btn-primary">
                <span>Explore Menu</span>
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Find Us</span>
              </a>
            </div>

            {/* Stats */}
            <div 
              className={`flex gap-8 mt-12 justify-center lg:justify-start transition-all duration-700 ${
                loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '400ms' }}
            >
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-coffee-800">10+</div>
                <div className="font-body text-sm text-coffee-500">Years Serving</div>
              </div>
              <div className="w-px bg-coffee-200" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-coffee-800">#1</div>
                <div className="font-body text-sm text-coffee-500">Chai Latte</div>
              </div>
              <div className="w-px bg-coffee-200" />
              <div className="text-center">
                <div className="font-display text-3xl font-bold text-coffee-800">5AM</div>
                <div className="font-body text-sm text-coffee-500">Early Bird</div>
              </div>
            </div>
          </div>

          {/* 3D Coffee Cup */}
          <div
            className={`relative flex items-center justify-center transition-all duration-1000 ${
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '500ms' }}
          >
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-coffee-400/30 to-terracotta-400/30 rounded-full blur-3xl scale-110" />

              {/* 3D Coffee Cup Canvas */}
              <div className="relative z-10 w-80 h-96 md:w-[420px] md:h-[500px]">
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 border-4 border-coffee-300 border-t-coffee-600 rounded-full animate-spin" />
                  </div>
                }>
                  <CoffeeCup3D />
                </Suspense>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-terracotta-400 rounded-2xl flex items-center justify-center shadow-lg animate-float">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>

              <div
                className="absolute bottom-8 -left-6 z-20 bg-white rounded-2xl p-4 shadow-xl animate-float"
                style={{ animationDelay: '1s' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-olive-100 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-olive-600" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zm0-2a8 8 0 100-16 8 8 0 000 16zm-1-5h2v2h-2v-2zm0-8h2v6h-2V7z" />
                    </svg>
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-coffee-800">Best Chai Latte</div>
                    <div className="font-body text-xs text-coffee-500">in Australia!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-700 ${
          loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
        style={{ transitionDelay: '800ms' }}
      >
        <span className="font-body text-xs text-coffee-500 tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 border-2 border-coffee-300 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-coffee-400 rounded-full animate-bounce" />
        </div>
      </div>

      {/* Wave Divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path 
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" 
            className="fill-cream-50"
          />
        </svg>
      </div>
    </section>
  )
}

export default Hero
