import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Indice from "./components/Indice";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/indice" element={<Indice />} />
      </Routes>
    </Router>
  );
}

export default App;
