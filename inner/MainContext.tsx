import React, { createContext, useState, useContext } from 'react';

// Create a Context for the cart
const MainContext = createContext();

// Create a provider component
export const MainProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [showProfile, setShowProfile] = useState(false);
  // // Function to add products to the cart
  // const addToCart = (product) => {
  //   setCart((prevCart) => {
  //     const existingProduct = prevCart.find(item => item.id === product.id);
  //     if (existingProduct) {
  //       return prevCart.map(item =>
  //         item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
  //       );
  //     } else {
  //       return [...prevCart, { ...product, quantity: 1 }];
  //     }
  // });
  // };

  return (
    <MainContext.Provider value={{showProfile, setShowProfile }}>
      {children}
    </MainContext.Provider>
  );
};
export default MainContext;
// Custom hook to use the Cart context
// export const useMAin = () => {
//   return useContext(MainContext);
// };
