// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import Header from "./constainer/Header";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ProductListing from "./constainer/ProductListing";
import ProductDetails from "./constainer/ProductDetails";

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div className="App">
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={<ProductListing />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="*" element={<h2>404 Not Found!</h2>} />
          </Routes>
        </Router>
      </div>
    </>
  );
}

export default App;
