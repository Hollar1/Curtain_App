import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.scss";
import App from "./App.jsx";
import "keen-slider/keen-slider.min.css";
import { FilterContextProvider } from "../utils/userFilter.jsx";
import { CartContextProvider } from "../utils/useCart.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FilterContextProvider>
      <CartContextProvider>
        <App />
      </CartContextProvider>
    </FilterContextProvider>
  </StrictMode>
);
