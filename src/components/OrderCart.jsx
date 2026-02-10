import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { ordersAPI } from '../services/api'

const OrderCart = () => {
  const {
    cartItems,
    isCartOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    closeCart,
    getCartTotal,
    getCartCount,
  } = useCart()

  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [error, setError] = useState('')
  const [notes, setNotes] = useState('')

  const handlePlaceOrder = async () => {
    if (!isAuthenticated) {
      closeCart()
      navigate('/login', { state: { from: { pathname: '/' } } })
      return
    }

    setError('')
    setIsSubmitting(true)

    try {
      // Format items for API
      const items = cartItems.map(item => ({
        name: item.name,
        category: item.category,
        price: parseFloat(item.price.replace('$', '')),
        quantity: item.quantity,
      }))

      const response = await ordersAPI.create({ items, notes })
      setOrderNumber(response.data.data.orderNumber)
      setOrderPlaced(true)
      setNotes('')

      setTimeout(() => {
        clearCart()
        setOrderPlaced(false)
        setOrderNumber('')
        closeCart()
      }, 4000)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isCartOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={closeCart}
      />

      {/* Cart Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-cream-50 shadow-2xl z-50 flex flex-col animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-coffee-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-coffee-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-coffee-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-coffee-900">Your Order</h2>
              <p className="font-body text-sm text-coffee-500">
                {getCartCount()} {getCartCount() === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>
          <button
            onClick={closeCart}
            className="w-10 h-10 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-coffee-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Order Success Message */}
        {orderPlaced && (
          <div className="absolute inset-0 bg-cream-50 flex flex-col items-center justify-center z-10">
            <div className="w-20 h-20 bg-olive-100 rounded-full flex items-center justify-center mb-6 animate-scale-in">
              <svg className="w-10 h-10 text-olive-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-display text-2xl font-bold text-coffee-900 mb-2">Order Placed!</h3>
            {orderNumber && (
              <p className="font-display text-lg text-coffee-700 mb-2">
                Order #{orderNumber}
              </p>
            )}
            <p className="font-body text-coffee-600 text-center px-6">
              Thank you for your order. We'll have it ready for you soon!
            </p>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-coffee-100 rounded-full flex items-center justify-center mb-6">
                <svg className="w-12 h-12 text-coffee-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-coffee-800 mb-2">
                Your cart is empty
              </h3>
              <p className="font-body text-coffee-500 mb-6">
                Add some delicious items from our menu!
              </p>
              <button
                onClick={closeCart}
                className="btn-primary !py-3 !px-6"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={`${item.name}-${item.category}`}
                  className="bg-white rounded-2xl p-4 shadow-sm border border-coffee-100"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">{getCategoryIcon(item.category)}</span>
                        <span className="font-body text-xs text-coffee-500 uppercase tracking-wide">
                          {item.category}
                        </span>
                      </div>
                      <h4 className="font-display font-semibold text-coffee-900">{item.name}</h4>
                      <p className="font-body text-sm text-coffee-500">{item.description}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.name, item.category)}
                      className="w-8 h-8 rounded-full hover:bg-coffee-100 flex items-center justify-center text-coffee-400 hover:text-coffee-600 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.name, item.category, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center text-coffee-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                      </button>
                      <span className="font-display font-semibold text-coffee-900 w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.name, item.category, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-coffee-100 hover:bg-coffee-200 flex items-center justify-center text-coffee-700 transition-colors"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>
                    <span className="font-display text-lg font-bold text-coffee-700">
                      ${(parseFloat(item.price.replace('$', '')) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-coffee-200 p-6 bg-white">
            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Notes */}
            <div className="mb-4">
              <label className="block font-body text-sm text-coffee-700 mb-1">
                Special instructions (optional)
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any allergies or special requests?"
                rows={2}
                className="w-full px-3 py-2 text-sm border border-coffee-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coffee-500 resize-none"
              />
            </div>

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              className="w-full text-center font-body text-sm text-coffee-500 hover:text-coffee-700 mb-4 transition-colors"
            >
              Clear all items
            </button>

            {/* Total */}
            <div className="flex justify-between items-center mb-6">
              <span className="font-body text-lg text-coffee-700">Total</span>
              <span className="font-display text-2xl font-bold text-coffee-900">
                ${getCartTotal().toFixed(2)}
              </span>
            </div>

            {/* Login Notice */}
            {!isAuthenticated && (
              <p className="font-body text-sm text-coffee-600 text-center mb-4">
                Please sign in to place your order
              </p>
            )}

            {/* Place Order Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="w-full btn-primary !py-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Processing...</span>
                </div>
              ) : isAuthenticated ? (
                <span>Place Order</span>
              ) : (
                <span>Sign in to Order</span>
              )}
            </button>

            <p className="font-body text-xs text-coffee-400 text-center mt-4">
              Pay at the counter when you pick up your order
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-in-right {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

const getCategoryIcon = (category) => {
  const icons = {
    coffee: '☕',
    food: '🥙',
    drinks: '🥤',
    sweets: '🥐',
  }
  return icons[category.toLowerCase()] || '🍽️'
}

export default OrderCart
