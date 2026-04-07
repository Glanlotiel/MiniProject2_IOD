import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NavBar from "./components/NavBar.jsx";
import "./App.css";

function App() {
  return (
    <>
      <header className="header text-center">
        <h1> The Oxwaethan Roller </h1>
      </header>

      <BrowserRouter>
        <NavBar></NavBar>
        <Routes>
          <Route path="/" element={<Home></Home>}></Route>
          <Route path="/about" element={<About></About>}></Route>
          <Route path="/contact" element={<Contact></Contact>}></Route>
        </Routes>
      </BrowserRouter>

      <footer className="footer text-center">
        <p> Made by Thomas C. Long with React and Bootstrap </p>
      </footer>
    </>
  );
}

export default App;
