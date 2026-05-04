import { useState } from "react"
import './App.css'
import Semaforo from './components/Semaforo'

function App() {
  const [estado, setEstado] = useState("rojo")

  return (
    <div style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h2>Simulador de semáforo</h2>

      <Semaforo estado={estado} />

      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "30px" }}>
        <button
          onClick={() => setEstado("rojo")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: estado === "rojo" ? "#ff4d4d" : "#eee",
            color: estado === "rojo" ? "#fff" : "#333",
            transition: "all 0.3s ease",
          }}
        >
          Rojo
        </button>

        <button
          onClick={() => setEstado("amarillo")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: estado === "amarillo" ? "#ffd700" : "#eee",
            color: estado === "amarillo" ? "#333" : "#333",
            transition: "all 0.3s ease",
          }}
        >
          Amarillo
        </button>

        <button
          onClick={() => setEstado("verde")}
          style={{
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
            backgroundColor: estado === "verde" ? "#4caf50" : "#eee",
            color: estado === "verde" ? "#fff" : "#333",
            transition: "all 0.3s ease",
          }}
        >
          Verde
        </button>
      </div>
    </div>
  )
}

export default App