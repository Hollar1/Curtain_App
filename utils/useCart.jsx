import { useState, useContext, createContext } from "react";

export const CartContext = createContext();

export const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
  };
  const handleRemoveFromCart = (item) => {
    const exit = cart.find((product) => product === item); // i don't have id so i will use fide to search for the one i want to delete
    setCart((prev) => prev.filter((item) => item !== exit));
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
