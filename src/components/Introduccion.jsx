import React from "react";
import "./Introduccion.css";
import { useNavigate } from "react-router-dom";

function Introduccion() {
  const navigate = useNavigate();

  return (
    <div className="intro">
      <h1>INTRODUCCIÓN</h1>

      <div className="dialogo">
        <p>
          ¡Comienza tu aventura en <span className="highlight">Quiz</span>! <br />
          Cada pregunta es una oportunidad para demostrar tus habilidades, <br />
          ganar puntos y superar tus propios límites. <br />
          ¿Podrás llegar al nivel más alto y convertirte <br />
          en el <span className="highlight">campeón</span>? 🏆
        </p>
      </div>

      <button className="next-btn" onClick={() => navigate("/reglas")}>
        NEXT
      </button>
    </div>
  );
}

export default Introduccion;
