function CajaColor({ color = "#ffffff", titulo = "Caja de color" }) {
  return (
    <div
      style={{
        backgroundColor: color,
        padding: "30px",
        borderRadius: "12px",
        border: "1px solid #ccc",
        textAlign: "center",
        transition: "background-color 0.4s ease",
      }}
    >
      <h3 style={{ margin: 0, color: "#333" }}>{titulo}</h3>
      <p style={{ margin: "8px 0 0", color: "#555" }}>Color actual: {color}</p>
    </div>
  )
}

export default CajaColor