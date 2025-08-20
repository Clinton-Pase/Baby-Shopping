import { useState } from "react";
import img1 from "../assets/Rectangle 392.png";
import img2 from "../assets/Rectangle 422.png";
import img3 from "../assets/Rectangle 392 (1).png";
import img4 from "../assets/Rectangle 412 (2).png";
import fb from "../assets/Vector2 (20).png";
import tw from "../assets/Vector2 (19).png";
import ig from "../assets/Group2 (2).png";
import play from "../assets/pngegg 12.png";
import { CartContext } from "./CartContext"; 
import { useContext } from "react";


const Arrival = () => {

      const [filter, setFilter] = useState("option1");

       const { addToCart } = useContext(CartContext);

  const products = [
    { id: 1, name: "Girls pink cotton set", price: 99, oldPrice: 499, gender: "female", img: img1 },
    { id: 2, name: "Boys denim jacket", price: 199, oldPrice: 399, gender: "male", img: img2 },
    { id: 3, name: "Girls 2-piece set", price: 299, oldPrice: 499, gender: "female", img: img3 },
    { id: 4, name: "Boys shorts & shirt", price: 259, oldPrice: 399, gender: "male", img: img4},
     { id: 5, name: "Girls pink denim set", price: 299, oldPrice: 499, gender: "female", img: img3 },
    { id: 6, name: "Boys Black denim jacket", price: 199, oldPrice: 399, gender: "male", img: img4 },
    { id: 7, name: "Girls 2-piece set", price: 200, oldPrice: 499, gender: "female", img: img1 },
    { id: 8, name: "Boys shorts & shirt", price: 249, oldPrice: 399, gender: "male", img: img2 },
     { id: 9, name: "Girls pink 2-piece set", price: 299, oldPrice: 499, gender: "female", img: img1 },
    { id: 10, name: "Boys denim jacket", price: 109, oldPrice: 300, gender: "male", img: img2 },
    { id: 11, name: "Girls 2-piece set", price: 299, oldPrice: 499, gender: "female", img: img3 },
    { id: 12, name: "Boys 2-piece", price: 249, oldPrice: 399, gender: "male", img: img4 },
    // Add the rest...
  ];

  const filteredProducts = products.filter((p) => {
    if (filter === "option1") return true;
    if (filter === "option2") return p.gender === "female";
    if (filter === "option3") return p.gender === "male";
    return true;
  });
  return (
    <>
      <div className="arrive">
        <h2>NEW ARRIVALS</h2>
        <div className="arrivals-header">
          <p>Sort by:</p>
          <select
            className="dropdown"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="option1">New Arrivals</option>
            <option value="option2">Female baby wears</option>
            <option value="option3">Male baby wears</option>
          </select>
        </div>

        <div className="grid">
          {filteredProducts.map((item) => (
            <div className="grid-item" key={item.id}>
              <img src={item.img} alt={item.name} />
              <p>{item.name}</p>
              <div className="price">
                <h4>${item.price}</h4>
                <h4 id="cancel">${item.oldPrice}</h4>
              </div>
        <button onClick={() => {  addToCart(item);  alert("Added to cart!");}}> Add to cart</button>
            </div>
          ))}
        </div>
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
    </>
  );
};

export default Arrival;
