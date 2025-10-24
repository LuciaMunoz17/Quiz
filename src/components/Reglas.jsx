import React from "react";
import "./Reglas.css";
import { useNavigate } from "react-router-dom";
import coin from "../assets/images/moneda.png";
import bomb from "../assets/images/bomba.jpg"; // reemplazá si tenés una bomba
import tree from "../assets/images/fondo.webp"; // o tu fondo pixelado

function Reglas() {
  const navigate = useNavigate();

  return (
    <div className="reglas">
      <h1>REGLAS DEL JUEGO</h1>

      <div className="tabla">
        <p className="descripcion">
          Cada pregunta tiene un tiempo limitado para responder.
          <br /> ¡Apresúrate! ⏱️
        </p>

        <table>
          <tbody>
            <tr>
              <td>1 Respuesta correcta</td>
              <td className="igual">=</td>
              <td>1 Punto</td>
              <td><img src={coin} alt="moneda" className="icono" /></td>
            </tr>

            <tr>
              <td>2 Respuestas correctas</td>
              <td className="igual">=</td>
              <td>3 Puntos</td>
              <td><img src={coin} alt="moneda" className="icono" /></td>
            </tr>

            <tr>
              <td>Respuesta incorrecta</td>
              <td className="igual">=</td>
              <td>-1 Punto</td>
              <td><img src={bomb} alt="bomba" className="icono" /></td>
            </tr>
          </tbody>
        </table>
      </div>

      <button className="next-btn" onClick={() => navigate("/nivel1")}>
        NEXT
      </button>
    </div>
  );
}

export default Reglas;
