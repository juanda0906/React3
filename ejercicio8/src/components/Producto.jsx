function Producto({ nombre, precio, descripcion }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "12px",
        padding: "20px",
        backgroundColor: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        transition: "transform 0.2s ease",
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-4px)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0px)"}
    >
      <h3 style={{ margin: "0 0 8px", color: "#1a1a2e" }}>{nombre}</h3>

      <p style={{ margin: "0 0 12px", color: "#555", fontSize: "14px" }}>
        {descripcion}
      </p>

      <span
        style={{
          backgroundColor: "#d4edda",
          color: "green",
          fontWeight: "bold",
          padding: "4px 12px",
          borderRadius: "20px",
          fontSize: "15px",
        }}
      >
        ${precio.toLocaleString()}
      </span>
    </div>
  )
}

export default Producto