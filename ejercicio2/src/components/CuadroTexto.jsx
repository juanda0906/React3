import { useState } from "react"

function CuadroTexto() {
  const [texto, setTexto] = useState("")

  const limiteCaracteres = 10
  const excedido = texto.length > limiteCaracteres

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Cuadro de texto con límite</h2>

      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escribe algo..."
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "8px",
          border: excedido ? "2px solid red" : "2px solid #ccc",
          backgroundColor: excedido ? "#ffe0e0" : "#fff",
          outline: "none",
          boxSizing: "border-box",
        }}
      />

      <p style={{ color: excedido ? "red" : "#555", marginTop: "8px" }}>
        {texto.length} / {limiteCaracteres} caracteres
        {excedido && " — ¡Límite excedido!"}
      </p>
    </div>
  )
}

export default CuadroTexto