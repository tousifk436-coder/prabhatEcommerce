import { createContext, useContext, useState } from "react";

export const shopContext = createContext();

function ShopState({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    console.log(product);
    const existProduct = cartItems.find((elm) => elm?._id === product?._id);
    if (existProduct) {
      //   const newArr = cartItems.map((elm) => {
      //     return elm._id === product._id
      //       ? { ...elm, quantity: elm.quantity + 1 }
      //       : elm;
      //   });
      //   return setCartItems(newArr);

      return setCartItems((prevProduct) =>
        prevProduct.map((elm) =>
          elm._id === product._id
            ? { ...elm, quantity: elm.quantity + 1 }
            : elm,
        ),
      );
    }
    setCartItems([...cartItems, { ...product, quantity: 1 }]);
  };

  const newPriceCalculator = (price, disPrice) => {
    const newPrice = price - ((price * disPrice) / 100).toFixed(2);
    return newPrice.toFixed(2);
  };

  const incQuantity = (pid) => {
    setCartItems((preCartItems) =>
      preCartItems.map((elm) =>
        elm._id === pid ? { ...elm, quantity: elm.quantity + 1 } : elm,
      ),
    );
  };
  const decQuantity = (pid) => {
    setCartItems((preCartItems) =>
      preCartItems.map((elm) =>
        elm._id === pid
          ? {
              ...elm,
              quantity: elm.quantity > 1 ? elm.quantity - 1 : elm.quantity,
            }
          : elm,
      ),
    );
  };

  const removeCartItems = (pid) => {
    setCartItems((prevCartItems) =>
      prevCartItems.filter((elm) => elm._id !== pid),
    );
  };

  const total = cartItems?.reduce(
    (acc, elm) =>
      acc +
      newPriceCalculator(elm.price, elm.discountPercentage) * elm.quantity,
    0,
  );

  return (
    <shopContext.Provider
      value={{ cartItems, total, addToCart, newPriceCalculator, incQuantity, decQuantity, removeCartItems }}
    >
      {children}
    </shopContext.Provider>
  );
}

export default ShopState;

export const useShopState = () => {
  const data = useContext(shopContext);
  return data;
};
