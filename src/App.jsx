import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Arrival from "./components/Arrival";
import "./index.css";

const App = () => {
  return (
    <div className="site-container">
      <div className="App">
        <Navbar />

        <div className="content">
          <Home />
        </div>

        <div className="display">
          <Arrival />
        </div>

      </div>
      
    </div>
  );
};

export default App;
