import { useState } from "react"
import "./TemaOscuro.css"

function TemaOscuro() {
  const [oscuro, setOscuro] = useState(false)

  return (
    <div
      className={oscuro ? "tema-oscuro" : "tema-claro"}
      style={{
        maxWidth: "400px",
        margin: "40px auto",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        fontFamily: "sans-serif",
        transition: "all 0.4s ease",
      }}
    >
      <h2>{oscuro ? "Tema oscuro" : " Tema claro"}</h2>

      <p>
        {oscuro
          ? "Estás usando el tema oscuro, ideal para la noche."
          : "Estás usando el tema claro, ideal para el día."}
      </p>

      <button
        className={oscuro ? "boton-oscuro" : "boton-claro"}
        onClick={() => setOscuro(!oscuro)}
        style={{
          marginTop: "20px",
          padding: "10px 28px",
          fontSize: "15px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
          transition: "all 0.4s ease",
        }}
      >
        {oscuro ? "Cambiar a claro" : "Cambiar a oscuro"}
      </button>
    </div>
  )
}

export default TemaOscuro