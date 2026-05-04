function TablaProductos({ productos }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontFamily: "sans-serif",
          fontSize: "15px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#1a1a2e", color: "#fff" }}>
            <th style={thEstilo}>Nombre</th>
            <th style={thEstilo}>Categoría</th>
            <th style={thEstilo}>Precio</th>
            <th style={thEstilo}>Estado</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr
              key={producto.id}
              style={{
                backgroundColor: producto.disponible ? "#f9fff9" : "#fff5f5",
                opacity: producto.disponible ? 1 : 0.7,
              }}
            >
              <td style={tdEstilo}>{producto.nombre}</td>
              <td style={{ ...tdEstilo, color: "#555" }}>{producto.categoria}</td>
              <td style={{ ...tdEstilo, fontWeight: "bold", color: "#1a7a1a" }}>
                {producto.precio.toLocaleString("es-CO", {
                  style: "currency",
                  currency: "COP",
                  minimumFractionDigits: 0,
                })}
              </td>
              <td style={tdEstilo}>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "bold",
                    backgroundColor: producto.disponible ? "#d4edda" : "#f8d7da",
                    color: producto.disponible ? "green" : "red",
                  }}
                >
                  {producto.disponible ? "Disponible" : "No disponible"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const thEstilo = {
  padding: "14px 16px",
  textAlign: "left",
  fontWeight: "600",
  letterSpacing: "0.5px",
}

const tdEstilo = {
  padding: "12px 16px",
  borderBottom: "1px solid #eee",
}

export default TablaProductos