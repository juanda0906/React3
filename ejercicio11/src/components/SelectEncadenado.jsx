import { useState } from "react"

const datos = {
  Colombia: {
    Antioquia: ["Medellín", "Envigado", "Bello", "Itagüí"],
    Cundinamarca: ["Bogotá", "Soacha", "Chía", "Zipaquirá"],
    Cauca: ["Popayán", "Santander de Quilichao", "Patía", "Bolívar"],
    Valle: ["Cali", "Buenaventura", "Palmira", "Tuluá"],
  },
  México: {
    "Jalisco": ["Guadalajara", "Zapopan", "Tlaquepaque", "Tonalá"],
    "Nuevo León": ["Monterrey", "San Nicolás", "Apodaca", "Escobedo"],
    "Ciudad de México": ["Coyoacán", "Tlalpan", "Xochimilco", "Iztapalapa"],
  },
  Argentina: {
    "Buenos Aires": ["La Plata", "Mar del Plata", "Quilmes", "Lanús"],
    "Córdoba": ["Córdoba", "Villa Carlos Paz", "Río Cuarto", "Villa María"],
    "Mendoza": ["Mendoza", "San Rafael", "Godoy Cruz", "Luján de Cuyo"],
  },
}

function SelectEncadenado() {
  const [pais, setPais]           = useState("")
  const [departamento, setDepartamento] = useState("")
  const [ciudad, setCiudad]       = useState("")

  const manejarPais = (e) => {
    setPais(e.target.value)
    setDepartamento("")
    setCiudad("")
  }

  const manejarDepartamento = (e) => {
    setDepartamento(e.target.value)
    setCiudad("")
  }

  const paises       = Object.keys(datos)
  const departamentos = pais ? Object.keys(datos[pais]) : []
  const ciudades      = departamento ? datos[pais][departamento] : []

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
        Selección de ubicación
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

        <div>
          <label style={labelEstilo}>País</label>
          <select value={pais} onChange={manejarPais} style={selectEstilo}>
            <option value="">-- Selecciona un país --</option>
            {paises.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelEstilo}>Departamento</label>
          <select
            value={departamento}
            onChange={manejarDepartamento}
            style={{
              ...selectEstilo,
              backgroundColor: !pais ? "#f5f5f5" : "#fff",
              cursor: !pais ? "not-allowed" : "pointer",
            }}
            disabled={!pais}
          >
            <option value="">-- Selecciona un departamento --</option>
            {departamentos.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={labelEstilo}>Ciudad</label>
          <select
            value={ciudad}
            onChange={(e) => setCiudad(e.target.value)}
            style={{
              ...selectEstilo,
              backgroundColor: !departamento ? "#f5f5f5" : "#fff",
              cursor: !departamento ? "not-allowed" : "pointer",
            }}
            disabled={!departamento}
          >
            <option value="">-- Selecciona una ciudad --</option>
            {ciudades.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

      </div>

      {pais && departamento && ciudad && (
        <div
          style={{
            marginTop: "28px",
            padding: "16px",
            borderRadius: "10px",
            backgroundColor: "#d4edda",
            border: "1px solid #b2dfdb",
            textAlign: "center",
          }}
        >
          <p style={{ margin: 0, color: "#1a5e1a", fontWeight: "bold", fontSize: "15px" }}>
            Ubicación seleccionada
          </p>
          <p style={{ margin: "6px 0 0", color: "#333" }}>
            {ciudad}, {departamento}, {pais}
          </p>
        </div>
      )}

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

const selectEstilo = {
  width: "100%",
  padding: "10px 12px",
  fontSize: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  transition: "all 0.3s ease",
}

export default SelectEncadenado