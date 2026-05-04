import { useState } from "react"

function ListaEstilos() {
  const [activado, setActivado] = useState(false)

  const frutas = ["Manzana", "Banano", "Naranja", "Uva", "Fresa"]

  const estiloActivado = {
    backgroundColor: "#d4edda",
    color: "green",
    fontWeight: "bold",
    borderLeft: "4px solid green",
    transform: "translateX(8px)",
  }

  const estiloNormal = {
    backgroundColor: "#f9f9f9",
    color: "#333",
    fontWeight: "normal",
    borderLeft: "4px solid transparent",
    transform: "translateX(0px)",
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Lista de frutas</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {frutas.map((fruta, index) => (
          <li
            key={index}
            style={{
              padding: "10px 14px",
              marginBottom: "8px",
              borderRadius: "8px",
              transition: "all 0.3s ease",
              ...(activado ? estiloActivado : estiloNormal),
            }}
          >
            {fruta}
          </li>
        ))}
      </ul>

      <button
        onClick={() => setActivado(!activado)}
        style={{
          marginTop: "10px",
          padding: "10px 24px",
          fontSize: "15px",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer",
          backgroundColor: activado ? "#f8d7da" : "#d4edda",
          color: activado ? "red" : "green",
          fontWeight: "bold",
          transition: "all 0.3s ease",
        }}
      >
        {activado ? "Quitar estilo" : "Aplicar estilo"}
      </button>

    </div>
  )
}

export default ListaEstilos