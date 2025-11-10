import React, { createContext, useState } from 'react';

// 1. Create the context
// THIS IS THE LINE THAT FIXES YOUR ERROR:
export const CartContext = createContext();

// 2. Create the provider component
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Add to cart function
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Check if item already in cart
      const existingItem = prevItems.find((item) => item._id === product._id);
      if (existingItem) {
        // Just increase quantity (for simplicity, we'll skip this for now)
        alert(`${product.name} is already in the cart`);
        return prevItems;
      } else {
        // Add new item (with quantity 1)
        alert(`Added ${product.name} to cart!`);
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove from cart function (you can add this later)
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== productId)
    );
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};