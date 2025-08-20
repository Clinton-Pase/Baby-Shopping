import React, { useContext } from "react";
import { CartContext } from "./CartContext";
import img1 from "../assets/Rectangle 392.png";
import img2 from "../assets/Rectangle 422.png";
import img3 from "../assets/Rectangle 392 (1).png";
import img4 from "../assets/Rectangle 412 (2).png";
import fb from "../assets/Vector2 (20).png";
import tw from "../assets/Vector2 (19).png";
import ig from "../assets/Group2 (2).png";
import play from "../assets/pngegg 12.png";


const CartPage = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, removeFromCart, getTotal } = useContext(CartContext);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    alert("Checkout successful!");
    // Optional: call a context function to clear cart if you have one
  };

  return (
    <div className="cart-page">
   <div className="cart-content"> 
    <h2>My Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <div className="cart-item-details">
                <p className="cart-item-name">{item.name}</p>
                <p className="cart-item-price">${item.price}</p>
                <div className="quantity-controls">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                <p className="cart-item-subtotal">Subtotal: ${item.price * item.quantity}</p>
                <button className="remove-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h3>Total: ${getTotal()}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
      )}

</div>  
    
          <footer>
            <div className="footer">
              <div className="about">
                <h3>ABOUT MY BABY WEAR</h3>
            <p>
            In the bustling world of baby fashion, MyBabyWear stands out as a beacon of quality,
            style, and care. Our store is dedicated to providing the finest clothing and
            accessories for your little one, ensuring they are dressed in comfort and elegance
            from their very first days.
          </p>
                <div className="soc">
                  <img src={fb} alt="Facebook" />
            <img src={tw}alt="Twitter" />
            <img src={ig} alt="Instagram" />
                </div>
              </div>
    
              <div className="app">
                <h3>DOWNLOAD OUR APP</h3>
                <img src={play}></img>
              </div>
    
              <div className="news">
                <h3>Join Our Newsletter</h3>
                   <p>
            Stay connected with MyBabyWear by subscribing to our newsletter!
            Be the first to know about new arrivals, exclusive offers, and events tailored just for you.
          </p>
                  <div className="newsletter-form">
            <input placeholder="Enter Your Email Address" />
            <button>Submit</button>
          </div>
              </div>
            </div>
          </footer>

    </div>
    
  )
}

export default CartPage
