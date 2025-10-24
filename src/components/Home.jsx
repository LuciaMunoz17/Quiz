// src/components/Home.jsx
import React from "react";
import "./Home.css";
import fondo from "../assets/images/fondo.webp";
import personaje1 from "../assets/images/personaje1.png";
import personaje2 from "../assets/images/personaje2.png";
import startButton from "../assets/images/start.png";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate("/indice"); // 👉 redirige a la siguiente pantalla
  };

  return (
    <div className="home">
      <img src={fondo} alt="Fondo" className="fondo" />

      <div className="contenido">
        <h1>¡QUIZ!</h1>
        <h2>Juego de Adivinanzas y Preguntas</h2>

        <div className="personajes">
          <img src={personaje1} alt="Personaje 1" className="personaje" />
          <button onClick={handleStart} className="start-btn">
            <img src={startButton} alt="Start" />
          </button>
          <img src={personaje2} alt="Personaje 2" className="personaje" />
        </div>
      </div>
    </div>
  );
}

export default Home;
