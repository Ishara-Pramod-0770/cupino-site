import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react'
import { useAuth } from './AuthContext'

const CartContext = createContext()

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

// Helper to get cart key for user
const getCartKey = (userId) => `cupino_cart_${userId}`

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { user, isAuthenticated, loading } = useAuth()
  const hasLoadedCart = useRef(false)
  const previousUserId = useRef(null)

  // Get user ID (handle both _id and id)
  const userId = user?._id || user?.id

  // Load cart from localStorage when auth is done loading and user is authenticated
  useEffect(() => {
    // Wait for auth to finish loading
    if (loading) {
      return
    }

    // If user changed (login/logout), reset the loaded flag
    if (previousUserId.current !== userId) {
      hasLoadedCart.current = false
      previousUserId.current = userId
    }

    // Don't reload if already loaded for this user
    if (hasLoadedCart.current) {
      return
    }

    if (isAuthenticated && userId) {
      // Load cart for logged-in user
      const savedCart = localStorage.getItem(getCartKey(userId))
      if (savedCart) {
        try {
          const parsedCart = JSON.parse(savedCart)
          if (Array.isArray(parsedCart) && parsedCart.length > 0) {
            setCartItems(parsedCart)
          }
        } catch (error) {
          console.error('Error loading cart from localStorage:', error)
        }
      }
      hasLoadedCart.current = true
    } else {
      // User is not authenticated, clear cart
      setCartItems([])
      hasLoadedCart.current = true
    }
  }, [loading, isAuthenticated, userId])

  // Save cart to localStorage when cart changes (only for logged-in users)
  useEffect(() => {
    // Don't save until we've loaded the initial cart
    if (!hasLoadedCart.current) {
      return
    }

    if (isAuthenticated && userId) {
      // Save current cart to localStorage
      localStorage.setItem(getCartKey(userId), JSON.stringify(cartItems))
    }
  }, [cartItems, isAuthenticated, userId])

  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      const existingItem = prev.find(
        (i) => i.name === item.name && i.category === item.category
      )
      if (existingItem) {
        return prev.map((i) =>
          i.name === item.name && i.category === item.category
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((itemName, category) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.name === itemName && i.category === category))
    )
  }, [])

  const updateQuantity = useCallback((itemName, category, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemName, category)
      return
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.name === itemName && i.category === category
          ? { ...i, quantity }
          : i
      )
    )
  }, [removeFromCart])

  const clearCart = useCallback(() => {
    setCartItems([])
    // Also clear from localStorage when cart is cleared
    if (userId) {
      localStorage.removeItem(getCartKey(userId))
    }
  }, [userId])

  const toggleCart = useCallback(() => {
    setIsCartOpen((prev) => !prev)
  }, [])

  const openCart = useCallback(() => {
    setIsCartOpen(true)
  }, [])

  const closeCart = useCallback(() => {
    setIsCartOpen(false)
  }, [])

  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''))
      return total + price * item.quantity
    }, 0)
  }, [cartItems])

  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0)
  }, [cartItems])

  const value = {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleCart,
    openCart,
    closeCart,
    getCartTotal,
    getCartCount,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export default CartContext
