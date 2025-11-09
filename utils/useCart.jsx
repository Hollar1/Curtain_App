import { useState, useContext, createContext } from "react";

export const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  console.log(cart);
  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };
  const handleRemoveFromCart = (order_id) => {
    // const exit = cart.find((product) => product === item);
    setCart((prev) => prev.filter((item) => item.order_id !== order_id));
  };
  return (
    <CartContext.Provider
      value={{ cart, handleAddToCart, handleRemoveFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
export const useCartContext = () => useContext(CartContext);
