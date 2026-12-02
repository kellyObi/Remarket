import React, { createContext, useContext, useState } from "react";
import products from "../data/products";

const ProductsContext = createContext();

export function ProductsProvider({ children }) {
  const [allProducts, setAllProducts] = useState(products);

  const addProduct = (newProduct) => {
    setAllProducts((previousProducts) => [
      newProduct,
      ...previousProducts,
    ]);
  };

  return (
    <ProductsContext.Provider value={{ allProducts, addProduct }}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  return useContext(ProductsContext);
}