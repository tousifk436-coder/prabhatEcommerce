import { createContext, useContext, useState } from "react";

export const ProductContext = createContext(null);

function ProductState({ children }) {
  const [product, setProduct] = useState([]);

  const [category, setCategory] = useState("");

  const [changer, setChanger] = useState(0)

  return (
    <ProductContext.Provider
      value={{ product, category, setProduct, setCategory, changer, setChanger }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export default ProductState;

export const useProduct = () => useContext(ProductContext);
