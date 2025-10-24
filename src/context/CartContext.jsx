import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(
    localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []
  );
  const [userInfo, setUserInfo] = useState(
    localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null
  );

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    if (!userInfo) {
      alert("⚠️ You must login to add items to the cart!");
      return;
    }

    const exists = cart.find((p) => p._id === product._id);
    if (!exists) setCart([...cart, { ...product, quantity: 1 }]);
    else alert("⚠️ Item already in cart!");
  };

  const removeFromCart = (id) => setCart(cart.filter((p) => p._id !== id));

  const updateQuantity = (id, qty) =>
    setCart(cart.map((p) => (p._id === id ? { ...p, quantity: qty } : p)));

  // <-- CLEAR CART FUNCTION
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}
