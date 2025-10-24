import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Indice from "./components/Indice";
import Introduccion from "./components/Introduccion";
import Reglas from "./components/Reglas";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/indice" element={<Indice />} />
        <Route path="/introduccion" element={<Introduccion />} />
        <Route path="/reglas" element={<Reglas />} />
      </Routes>
    </Router>
  );
}

export default App;
