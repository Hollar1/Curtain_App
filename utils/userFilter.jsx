import { useState, useContext, createContext } from "react";

export const FilterContext = createContext();

export const FilterContextProvider = ({ children }) => {
  const [selected_product, setSelected_product] = useState(null);

  return (
    <FilterContext.Provider value={{ selected_product, setSelected_product }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => useContext(FilterContext);
