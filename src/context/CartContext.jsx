import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const CartContext = createContext(null)

export const CartProvider = ({ children }) => {
  // Load cart from localStorage initially
  const [cartItem, setCartItem] = useState(() => {
    const storedCart = localStorage.getItem("cartItem");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItem));
  }, [cartItem]);
    
   const addToCart = (product) => {
     const itemInCart = cartItem.find((item) => item.id === product.id);
     const qty = product.quantity || 1; //  quantity passed from product

     if (itemInCart) {
       // increase quantity
       const updatedCart = cartItem.map((item) =>
         item.id === product.id
           ? { ...item, quantity: item.quantity + qty }
           : item
       );
       setCartItem(updatedCart);
       toast.success(`Increased quantity by ${qty}!`);
     } else {
       // add new item
       setCartItem([...cartItem, { ...product, quantity: qty }]);
       toast.success(`Added ${qty} item${qty > 1 ? "s" : ""} to cart!`);
     }
   };

    const updateQuantity = (cartItem, productId, action) => {
        setCartItem(cartItem.map(item => {
            if (item.id === productId) {
                let newUnit = item.quantity;
                if (action === "increase") {
                    newUnit = newUnit + 1
                    toast.success("Quantity is increased!")
                } else if (action === "decrease") {
                    newUnit = newUnit - 1
                    toast.success("Quantity is decreased!")
                }
                return newUnit > 0 ? {...item, quantity: newUnit} : null
            }
            return item
        }).filter(item => item != null) //remove quantity from zero
        ) 
    }

    const deleteItem = (productId) => {
        setCartItem(cartItem.filter(item => item.id !== productId))
        toast.success("Product is deleted from cart!")
    }

    return <CartContext.Provider value={{cartItem, setCartItem, addToCart, updateQuantity,deleteItem}}>
        {children}
    </CartContext.Provider>
}

export const useCart = ()=> useContext(CartContext)