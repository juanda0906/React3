import { useState } from "react"
import "./CuadroAlternar.css"

function CuadroAlternar() {
  const [estiloActivo, setEstiloActivo] = useState("estilo-uno")

  const alternar = () => {
    setEstiloActivo(estiloActivo === "estilo-uno" ? "estilo-dos" : "estilo-uno")
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Cuadro con estilos alternos</h2>

      <input
        type="text"
        className={estiloActivo}
        placeholder="Escribe algo aquí..."
      />

      <p style={{ color: "#888", marginTop: "8px" }}>
        Clase activa: <strong>{estiloActivo}</strong>
      </p>

      <button
        onClick={alternar}
        style={{
          marginTop: "10px",
          padding: "10px 24px",
          fontSize: "15px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          backgroundColor: estiloActivo === "estilo-uno" ? "#4a90e2" : "#e24a4a",
          color: "white",
          fontWeight: "bold",
          transition: "background-color 0.3s ease",
        }}
      >
        Alternar estilo
      </button>
    </div>
  )
}

export default CuadroAlternar