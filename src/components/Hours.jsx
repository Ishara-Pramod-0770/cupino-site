import React from 'react'

const Hours = () => {
  const schedule = [
    { day: 'Monday', hours: '5:00 AM - 7:00 PM', isOpen: true },
    { day: 'Tuesday', hours: '5:00 AM - 7:00 PM', isOpen: true },
    { day: 'Wednesday', hours: '5:00 AM - 7:00 PM', isOpen: true },
    { day: 'Thursday', hours: '5:00 AM - 7:00 PM', isOpen: true },
    { day: 'Friday', hours: '5:00 AM - 12:00 AM', isOpen: true, special: true },
    { day: 'Saturday', hours: '5:00 AM - 5:00 PM', isOpen: true },
    { day: 'Sunday', hours: 'Closed', isOpen: false },
  ]

  // Get current day
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <section id="hours" className="section-padding bg-cream-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cream-100 to-transparent" />
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-coffee-200/30 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-terracotta-200/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Hours Card */}
          <div className="animate-on-scroll opacity-0 transition-all duration-700 translate-y-[40px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
            <div className="glass-card p-8 md:p-10">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-coffee-100 rounded-2xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-coffee-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold text-coffee-800">Opening Hours</h3>
                  <p className="font-body text-sm text-coffee-500">We're here for your coffee fix</p>
                </div>
              </div>

              {/* Schedule */}
              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div
                    key={item.day}
                    className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                      item.day === today
                        ? 'bg-coffee-600 text-white shadow-lg shadow-coffee-600/30'
                        : 'bg-cream-100/50 hover:bg-cream-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.day === today && (
                        <span className="w-2 h-2 bg-terracotta-400 rounded-full animate-pulse" />
                      )}
                      <span className={`font-body font-medium ${
                        item.day === today ? 'text-white' : 'text-coffee-800'
                      }`}>
                        {item.day}
                      </span>
                      {item.special && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          item.day === today 
                            ? 'bg-white/20 text-white' 
                            : 'bg-terracotta-100 text-terracotta-600'
                        }`}>
                          Late Night!
                        </span>
                      )}
                    </div>
                    <span className={`font-body ${
                      item.day === today 
                        ? 'text-white font-semibold' 
                        : item.isOpen 
                          ? 'text-coffee-600' 
                          : 'text-coffee-400 italic'
                    }`}>
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              {/* Note */}
              <div className="mt-6 p-4 bg-olive-50 rounded-xl border border-olive-200">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-olive-600 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="font-body text-sm text-olive-700">
                    <span className="font-semibold">Early birds welcome!</span> We open at 5 AM for commuters heading to Central Station.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Location Info */}
          <div className="animate-on-scroll opacity-0 transition-all duration-700 translate-x-[40px] [&.visible]:opacity-100 [&.visible]:translate-x-0">
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-coffee-100 rounded-full mb-6">
              <span className="w-2 h-2 bg-coffee-500 rounded-full" />
              <span className="font-body text-sm font-medium text-coffee-700 tracking-wide uppercase">
                Find Us
              </span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-coffee-900 mb-6 leading-tight">
              Visit Our 
              <span className="text-gradient"> Cozy Corner</span>
            </h2>

            <p className="font-body text-lg text-coffee-600 mb-8 leading-relaxed">
              Located at the intersection of Elizabeth and Devonshire Streets, 
              we're just a stone's throw from Central Station. Look for the 
              welcoming aroma of fresh coffee!
            </p>

            {/* Address Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-terracotta-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-terracotta-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-display text-lg font-semibold text-coffee-800 mb-1">
                    Cupino Central Cafe
                  </h4>
                  <p className="font-body text-coffee-600 mb-3">
                    312 Elizabeth Street<br />
                    Surry Hills, NSW 2010<br />
                    Australia
                  </p>
                  <a 
                    href="https://maps.google.com/?q=312+Elizabeth+St,+Surry+Hills+NSW+2010" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-coffee-600 hover:text-coffee-800 font-body font-medium transition-colors"
                  >
                    <span>Get Directions</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Transport Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-cream-100 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🚂</span>
                  <span className="font-body font-semibold text-coffee-800">Train</span>
                </div>
                <p className="font-body text-sm text-coffee-600">
                  2 min walk from Central Station
                </p>
              </div>
              <div className="bg-cream-100 rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🚌</span>
                  <span className="font-body font-semibold text-coffee-800">Bus</span>
                </div>
                <p className="font-body text-sm text-coffee-600">
                  Multiple routes on Elizabeth St
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hours
