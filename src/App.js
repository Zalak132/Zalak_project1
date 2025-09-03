import React from "react";
import './App.css';
import NavBar from './component/Navbar';
import Home from './component/Home';
import AddProduct from './component/AddProduct';
import Product from './component/Product';
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add_product" element={<AddProduct />} />
        <Route path="/product/:id" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
