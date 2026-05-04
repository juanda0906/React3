import { useState } from "react"

function InputMayusculas() {
  const [texto, setTexto] = useState("")

  const manejarCambio = (e) => {
    setTexto(e.target.value.toUpperCase())
  }

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
        Convertir a mayúsculas
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

        <div>
          <label style={labelEstilo}>Escribe algo</label>
          <input
            type="text"
            value={texto}
            onChange={manejarCambio}
            placeholder="Escribe aquí..."
            style={inputEstilo}
          />
        </div>

        {texto && (
          <div
            style={{
              padding: "16px",
              borderRadius: "10px",
              backgroundColor: "#eaf4ff",
              border: "1px solid #b0d4f1",
            }}
          >
            <p style={{ margin: "0 0 4px", fontSize: "13px", color: "#555" }}>
              Resultado
            </p>
            <p style={{ margin: 0, fontSize: "22px", fontWeight: "bold", color: "#1a1a2e", letterSpacing: "2px" }}>
              {texto}
            </p>
          </div>
        )}

        {texto && (
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#888" }}>
            <span>Caracteres: {texto.length}</span>
            <button
              onClick={() => setTexto("")}
              style={{
                background: "none",
                border: "none",
                color: "#e24a4a",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              Limpiar
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

const labelEstilo = {
  display: "block",
  marginBottom: "6px",
  fontWeight: "bold",
  color: "#333",
  fontSize: "14px",
}

const inputEstilo = {
  width: "100%",
  padding: "10px 12px",
  fontSize: "16px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  boxSizing: "border-box",
  transition: "border 0.3s ease",
}

export default InputMayusculas