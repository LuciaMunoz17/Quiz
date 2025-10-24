// src/components/Indice.jsx
import React from "react";
import "./Indice.css";
import fondo from "../assets/images/fondo.webp";
import moneda from "../assets/images/moneda.png";
import torre from "../assets/images/torre.webp";
import { useNavigate } from "react-router-dom";

function Indice() {
  const navigate = useNavigate();

  const irA = (ruta) => {
    navigate(ruta);
  };

  return (
    <div className="indice">
      <img src={fondo} alt="fondo" className="fondo" />

      <div className="contenido">
        <h1>ÍNDICE</h1>

        <div className="menu">
          <div className="columna">
            <div className="opcion" onClick={() => irA("/introduccion")}>
              <span className="numero">1</span> Introducción
            </div>
            <div className="opcion" onClick={() => irA("/reglas")}>
              <span className="numero">2</span> Reglas
            </div>
            <div className="opcion" onClick={() => irA("/login")}>
              <span className="numero">3</span> Login / Registrarse
            </div>
          </div>

          <div className="columna">
            <div className="opcion" onClick={() => irA("/nivel1")}>
              <span className="numero">4</span> Nivel 1
            </div>
            <div className="opcion" onClick={() => irA("/nivel2")}>
              <span className="numero">5</span> Nivel 2
            </div>
            <div className="opcion" onClick={() => irA("/nivel3")}>
              <span className="numero">6</span> Nivel 3
            </div>
          </div>
        </div>

        <button className="next-btn" onClick={() => irA("/introduccion")}>
          NEXT
        </button>

        <div className="decoraciones">
          <img src={moneda} alt="moneda" className="moneda m1" />
          <img src={moneda} alt="moneda" className="moneda m2" />
          <img src={moneda} alt="moneda" className="moneda m3" />
          <img src={torre} alt="torre" className="torre" />
        </div>
      </div>
    </div>
  );
}

export default Indice;
