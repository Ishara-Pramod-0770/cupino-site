import React from 'react'

const Gallery = () => {
  const galleryItems = [
    {
      title: 'Signature Latte Art',
      category: 'Coffee',
      image: 'https://images.unsplash.com/photo-1504753793650-d4a2b783c15e?w=800&q=80',
      size: 'large'
    },
    {
      title: 'Fresh Croissants',
      category: 'Pastry',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
      size: 'small'
    },
    {
      title: 'Perfect Espresso',
      category: 'Coffee',
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80',
      size: 'small'
    },
    {
      title: 'Cozy Corner',
      category: 'Ambiance',
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
      size: 'medium'
    },
    {
      title: 'Avocado Toast',
      category: 'Breakfast',
      image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&q=80',
      size: 'medium'
    },
    {
      title: 'Cappuccino Love',
      category: 'Coffee',
      image: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?w=600&q=80',
      size: 'small'
    },
    {
      title: 'Barista at Work',
      category: 'Behind the Scenes',
      image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=600&q=80',
      size: 'small'
    },
    {
      title: 'Sweet Treats',
      category: 'Desserts',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      size: 'medium'
    },
    {
      title: 'Coffee Beans',
      category: 'Origin',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80',
      size: 'small'
    },
    {
      title: 'Morning Vibes',
      category: 'Ambiance',
      image: 'https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&q=80',
      size: 'medium'
    },
  ]

  return (
    <section id="gallery" className="section-padding bg-coffee-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-coffee-700/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-terracotta-600/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 transition-all duration-700 translate-y-[40px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <span className="text-xl">📸</span>
            <span className="font-body text-sm font-medium text-cream-200 tracking-wide uppercase">
              Gallery
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-6">
            Moments at <span className="text-terracotta-400">Cupino</span>
          </h2>
          
          <p className="font-body text-lg text-cream-300 max-w-2xl mx-auto">
            Take a peek into our cozy corner of Surry Hills. Every cup tells a story.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer animate-on-scroll opacity-0 transition-all duration-500 translate-y-[30px] [&.visible]:opacity-100 [&.visible]:translate-y-0 ${
                item.size === 'large' ? 'col-span-2 row-span-2 aspect-square' :
                item.size === 'medium' ? 'col-span-2 md:col-span-1 aspect-video md:aspect-square' :
                'aspect-square'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-coffee-900/60 via-transparent to-transparent" />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-coffee-900/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center p-4">
                <span className="font-display text-xl md:text-2xl font-bold text-cream-50 text-center mb-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {item.title}
                </span>
                <span className="font-body text-sm text-cream-300 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                  {item.category}
                </span>
                
                {/* View Button */}
                <button className="mt-4 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-cream-50 font-body text-sm transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150 hover:bg-white/30">
                  View Details
                </button>
              </div>

              {/* Corner Decoration */}
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-white/30 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-white/30 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-12 text-center animate-on-scroll opacity-0 transition-all duration-700 translate-y-[20px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
          <a 
            href="#" 
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-terracotta-500 to-coffee-600 rounded-full text-cream-50 font-body font-semibold hover:shadow-xl hover:shadow-terracotta-500/30 transition-all duration-300 hover:-translate-y-1"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span>Follow Us on Instagram</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery
