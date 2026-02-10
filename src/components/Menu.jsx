import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('coffee')
  const { addToCart, openCart, cartItems } = useCart()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleAddToCart = (item) => {
    if (!isAuthenticated) {
      // Redirect to login page, saving current location to return after login
      navigate('/login', { state: { from: location } })
      return
    }
    addToCart({
      ...item,
      category: activeCategory,
    })
  }

  const categories = [
    {
      id: 'coffee',
      name: 'Coffee',
      icon: '☕',
      image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
      description: 'Freshly roasted & expertly brewed'
    },
    {
      id: 'food',
      name: 'Food',
      icon: '🥙',
      image: 'https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600&q=80',
      description: 'Mediterranean flavours & hearty meals'
    },
    {
      id: 'drinks',
      name: 'Drinks',
      icon: '🥤',
      image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&q=80',
      description: 'Refreshing cold beverages'
    },
    {
      id: 'sweets',
      name: 'Sweets',
      icon: '🥐',
      image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',
      description: 'Freshly baked treats & pastries'
    },
  ]

  const menuItems = {
    coffee: [
      { name: 'Espresso', price: '$3.50', description: 'Rich and bold single shot', popular: false },
      { name: 'Long Black', price: '$4.00', description: 'Double shot with hot water', popular: false },
      { name: 'Flat White', price: '$4.50', description: 'Velvety smooth microfoam', popular: true },
      { name: 'Cappuccino', price: '$4.50', description: 'Classic with chocolate dust', popular: false },
      { name: 'Latte', price: '$4.50', description: 'Smooth and creamy', popular: false },
      { name: 'Chai Latte', price: '$5.00', description: 'Best in Australia! Spiced perfection', popular: true, special: true },
      { name: 'Hot Chocolate', price: '$4.50', description: 'Rich Belgian chocolate', popular: false },
      { name: 'Mocha', price: '$5.00', description: 'Coffee meets chocolate bliss', popular: false },
    ],
    food: [
      { name: 'Chicken Schnitzel Wrap', price: '$15.00', description: 'Crispy chicken with fresh salad', popular: true },
      { name: 'Halloumi Wrap', price: '$15.00', description: 'Grilled halloumi, Mediterranean style', popular: false },
      { name: 'Beef Kebab', price: '$14.00', description: 'Tender beef with house sauce', popular: true },
      { name: 'Falafel Plate', price: '$13.00', description: 'Homemade falafel with hummus', popular: false },
      { name: 'Snack Pack', price: '$12.00', description: 'Chips, meat, and all the sauces', popular: true },
      { name: 'Bacon & Egg Roll', price: '$8.00', description: 'Classic breakfast favourite', popular: false },
      { name: 'Smashed Avo Toast', price: '$14.00', description: 'Sourdough with fresh avocado', popular: false },
      { name: 'Moroccan Breakfast', price: '$16.00', description: 'Shakshuka with warm bread', popular: false },
    ],
    drinks: [
      { name: 'Fresh Orange Juice', price: '$6.00', description: 'Squeezed to order', popular: false },
      { name: 'Iced Coffee', price: '$5.50', description: 'Cold brew with vanilla ice cream', popular: true },
      { name: 'Iced Chocolate', price: '$5.50', description: 'Chilled chocolate indulgence', popular: false },
      { name: 'Smoothie', price: '$7.00', description: 'Mixed berry or mango', popular: false },
      { name: 'Soft Drinks', price: '$3.50', description: 'Various options available', popular: false },
      { name: 'Milkshake', price: '$6.00', description: 'Classic flavours', popular: false },
    ],
    sweets: [
      { name: 'Croissant', price: '$5.00', description: 'Buttery and flaky', popular: true },
      { name: 'Banana Bread', price: '$5.50', description: 'Homemade with walnuts', popular: false },
      { name: 'Muffin', price: '$4.50', description: 'Blueberry or chocolate chip', popular: false },
      { name: 'Cookies', price: '$3.50', description: 'Fresh baked daily', popular: false },
      { name: 'Baklava', price: '$4.00', description: 'Sweet Mediterranean treat', popular: true },
      { name: 'Tiramisu', price: '$7.00', description: 'Classic Italian dessert', popular: false },
    ],
  }

  return (
    <section id="menu" className="section-padding bg-gradient-to-b from-cream-50 to-cream-100 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-coffee-pattern opacity-50" />
      
      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className="text-center mb-16 animate-on-scroll opacity-0 transition-all duration-700 translate-y-[40px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-sm">
            <span className="text-xl">📋</span>
            <span className="font-body text-sm font-medium text-coffee-700 tracking-wide uppercase">
              Our Menu
            </span>
          </div>
          
          <h2 className="font-display text-4xl md:text-5xl font-bold text-coffee-900 mb-6">
            Crafted with <span className="text-gradient">Passion</span>
          </h2>
          
          <p className="font-body text-lg text-coffee-600 max-w-2xl mx-auto">
            From our signature chai latte to Mediterranean wraps, every item is 
            prepared fresh with quality ingredients.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-on-scroll opacity-0 transition-all duration-700 translate-y-[40px] [&.visible]:opacity-100 [&.visible]:translate-y-0 animate-delay-200">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-body font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-coffee-600 text-white shadow-lg shadow-coffee-600/30 scale-105'
                  : 'bg-white text-coffee-700 hover:bg-coffee-50 hover:shadow-md'
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* Category Banner */}
        <div className="mb-10 animate-on-scroll opacity-0 transition-all duration-700 translate-y-[30px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`relative overflow-hidden rounded-3xl transition-all duration-500 ${
                activeCategory === category.id ? 'block' : 'hidden'
              }`}
            >
              <div className="relative h-48 md:h-64">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-coffee-900/80 via-coffee-900/50 to-transparent" />
                <div className="absolute inset-0 flex items-center px-8 md:px-12">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-4xl md:text-5xl">{category.icon}</span>
                      <h3 className="font-display text-3xl md:text-4xl font-bold text-white">
                        {category.name}
                      </h3>
                    </div>
                    <p className="font-body text-cream-200 text-lg max-w-md">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {menuItems[activeCategory].map((item, index) => (
            <div
              key={item.name}
              className={`menu-card relative ${
                item.special ? 'ring-2 ring-terracotta-400 ring-offset-2' : ''
              }`}
            >
              {/* Popular Badge */}
              {item.popular && (
                <div className="absolute -top-2 -right-2 bg-terracotta-500 text-white text-xs font-body font-bold px-3 py-1 rounded-full shadow-md">
                  Popular
                </div>
              )}
              
              {/* Special Badge for Chai Latte */}
              {item.special && (
                <div className="absolute -top-2 -left-2 bg-gradient-to-r from-terracotta-500 to-coffee-500 text-white text-xs font-body font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <span>⭐</span>
                  <span>#1</span>
                </div>
              )}

              <div className="flex justify-between items-start mb-3">
                <h3 className="font-display text-lg font-semibold text-coffee-800">
                  {item.name}
                </h3>
                <span className="font-display text-xl font-bold text-coffee-600">
                  {item.price}
                </span>
              </div>
              
              <p className="font-body text-sm text-coffee-500 leading-relaxed">
                {item.description}
              </p>

              {/* Add to order button */}
              {/* <button
                onClick={() => handleAddToCart(item)}
                className={`mt-4 w-full py-2 border rounded-xl font-body text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 group ${
                  cartItems.some((i) => i.name === item.name && i.category === activeCategory)
                    ? 'bg-coffee-600 text-white border-coffee-600'
                    : 'border-coffee-200 text-coffee-600 hover:bg-coffee-600 hover:text-white hover:border-coffee-600'
                }`}
              >
                <svg className="w-4 h-4 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                {cartItems.some((i) => i.name === item.name && i.category === activeCategory)
                  ? `Added (${cartItems.find((i) => i.name === item.name && i.category === activeCategory)?.quantity || 0})`
                  : 'Add to Order'}
              </button> */}
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center animate-on-scroll opacity-0 transition-all duration-700 translate-y-[20px] [&.visible]:opacity-100 [&.visible]:translate-y-0">
          <p className="font-body text-sm text-coffee-500 italic">
            * Prices may vary. Halal options available. Ask our friendly staff for dietary requirements.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Menu
