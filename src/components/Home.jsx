import bgImage from "../assets/bgImage.png";

console.log(bgImage);
// The image is imported and stored in the bgImage variable.

const Home = () => {
  return (
    <div
      className="home"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <h2>
        Discover and sell <br></br> clothing for kids
      </h2>
      <p>
        Explore Charming Deals and Shop Pre-Loved Childrens Fashion Today.
        <br /> Discover Adorable Bargains and Embrace Sustainable Shopping.
      </p>
      <button>Start now</button>
    </div>
  );
};

export default Home;
