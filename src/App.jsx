import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Arrival from "./components/Arrival";
import "./index.css";
import React, { useState } from "react";
import { CartProvider } from "./components/CartContext";
import CartPage from "./components/CartPage";

const App = () => {

   const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (index) => {
    const updatedCart = cart.filter((_, i) => i !== index);
    setCart(updatedCart);
  };

  const checkout = () => {
    alert("Checkout successful!");
    setCart([]); // clear cart
  };


  return (
     <CartProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div className="content">
                  <Home />
                </div>
                <div className="display">
                  <Arrival />
                </div>
              </>
            }
          />

          <Route path="/cart" element={<CartPage />} />

          {/* Catch-all for unknown routes */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </CartProvider>
  );
};

export default App;
