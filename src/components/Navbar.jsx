import React, { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const Navbar = ({ scrollY }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)
  const { toggleCart, getCartCount } = useCart()
  const { user, isAuthenticated, isAdmin, logout } = useAuth()
  const location = useLocation()
  const cartCount = getCartCount()

  const isScrolled = scrollY > 50
  const isHomePage = location.pathname === '/'

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Hours', href: '#hours' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleLogout = async () => {
    await logout()
    setIsUserMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || !isHomePage
          ? 'bg-cream-50/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <div className={`relative transition-all duration-500 ${isScrolled || !isHomePage ? 'w-10 h-10' : 'w-12 h-12'}`}>
              {/* Coffee Cup Icon */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <circle
                  cx="50" cy="50" r="45"
                  className="fill-coffee-600 transition-colors group-hover:fill-coffee-700"
                />
                <path
                  d="M30 35 Q30 60 50 70 Q70 60 70 35 L70 32 L30 32 Z"
                  className="fill-cream-50"
                />
                <ellipse cx="50" cy="32" rx="20" ry="5" className="fill-cream-200" />
                <path
                  d="M70 40 Q85 40 85 50 Q85 60 70 60"
                  stroke="currentColor"
                  strokeWidth="4"
                  fill="none"
                  className="text-cream-50"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold transition-all duration-500 ${
                isScrolled || !isHomePage
                  ? 'text-xl text-coffee-800'
                  : 'text-2xl text-coffee-900'
              }`}>
                Cupino
              </span>
              <span className={`font-body text-xs tracking-widest uppercase transition-all duration-500 ${
                isScrolled || !isHomePage
                  ? 'text-coffee-500'
                  : 'text-coffee-600'
              }`}>
                Central Cafe
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {isHomePage && navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                  isScrolled
                    ? 'text-coffee-700 hover:text-coffee-900 hover:bg-coffee-100'
                    : 'text-coffee-800 hover:text-coffee-950 hover:bg-white/30'
                }`}
              >
                {link.name}
              </a>
            ))}

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="relative ml-4" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 ${
                    isScrolled || !isHomePage
                      ? 'text-coffee-700 hover:text-coffee-900 hover:bg-coffee-100'
                      : 'text-coffee-800 hover:text-coffee-950 hover:bg-white/30'
                  }`}
                >
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-coffee-200 flex items-center justify-center">
                      <span className="text-coffee-700 font-semibold text-sm">
                        {user?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <span className="font-medium text-sm hidden lg:block">{user?.name?.split(' ')[0]}</span>
                  <svg className={`w-4 h-4 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* User Dropdown */}
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl py-2 border border-coffee-100 animate-fade-in-up">
                    <div className="px-4 py-2 border-b border-coffee-100">
                      <p className="font-semibold text-coffee-900 truncate">{user?.name}</p>
                      <p className="text-sm text-coffee-500 truncate">{user?.email}</p>
                    </div>
                    <Link
                      to="/my-orders"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="block px-4 py-2 text-coffee-700 hover:bg-coffee-50 transition"
                    >
                      <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      My Orders
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="block px-4 py-2 text-coffee-700 hover:bg-coffee-50 transition"
                      >
                        <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 transition"
                    >
                      <svg className="w-4 h-4 inline-block mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : null
              /* Sign in button commented out
              <Link
                to="/login"
                className={`ml-4 px-4 py-2 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                  isScrolled || !isHomePage
                    ? 'text-coffee-700 hover:text-coffee-900 hover:bg-coffee-100'
                    : 'text-coffee-800 hover:text-coffee-950 hover:bg-white/30'
                }`}
              >
                Sign in
              </Link>
              */}

            <button
              onClick={toggleCart}
              className="ml-2 btn-primary !py-2.5 !px-6 text-sm relative"
            >
              <svg className="w-5 h-5 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Order
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-terracotta-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <span
                className={`h-0.5 bg-coffee-800 rounded-full transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              />
              <span
                className={`h-0.5 bg-coffee-800 rounded-full transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-0.5 bg-coffee-800 rounded-full transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? 'max-h-[500px] opacity-100 mt-6' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl">
            {isHomePage && navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-50 rounded-xl font-body font-medium transition-all"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.name}
              </a>
            ))}

            {/* Auth Links Mobile */}
            {isAuthenticated ? (
              <>
                <div className="border-t border-coffee-100 my-2 mx-4"></div>
                <div className="px-4 py-2">
                  <p className="font-semibold text-coffee-900">{user?.name}</p>
                  <p className="text-sm text-coffee-500">{user?.email}</p>
                </div>
                <Link
                  to="/my-orders"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-50 rounded-xl font-body font-medium transition-all"
                >
                  My Orders
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-50 rounded-xl font-body font-medium transition-all"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout()
                    setIsMenuOpen(false)
                  }}
                  className="block w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl font-body font-medium transition-all"
                >
                  Sign out
                </button>
              </>
            ) : null
              /* Mobile sign in buttons commented out
              <>
                <div className="border-t border-coffee-100 my-2 mx-4"></div>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-50 rounded-xl font-body font-medium transition-all"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-3 text-coffee-800 hover:text-coffee-950 hover:bg-coffee-50 rounded-xl font-body font-medium transition-all"
                >
                  Create account
                </Link>
              </>
              */}

            <button
              onClick={() => {
                setIsMenuOpen(false)
                toggleCart()
              }}
              className="block w-full mt-4 btn-primary text-center relative"
            >
              <svg className="w-5 h-5 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Order {cartCount > 0 && `(${cartCount})`}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
