function Semaforo({ estado = "rojo" }) {
  const colores = {
    rojo:     { fondo: "#ff4d4d", apagado: "#4a0000", mensaje: "Detente" },
    amarillo: { fondo: "#ffd700", apagado: "#4a3800", mensaje: "Precaución" },
    verde:    { fondo: "#4caf50", apagado: "#004a00", mensaje: "Avanza" },
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "sans-serif",
        marginTop: "40px",
      }}
    >
      <div
        style={{
          backgroundColor: "#1a1a1a",
          borderRadius: "16px",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          border: "4px solid #333",
        }}
      >
        {["rojo", "amarillo", "verde"].map((luz) => (
          <div
            key={luz}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: estado === luz ? colores[luz].fondo : colores[luz].apagado,
              boxShadow: estado === luz ? `0 0 20px ${colores[luz].fondo}` : "none",
              transition: "all 0.4s ease",
            }}
          />
        ))}
      </div>

      <p
        style={{
          marginTop: "20px",
          fontSize: "20px",
          fontWeight: "bold",
          color: colores[estado].fondo,
          transition: "color 0.4s ease",
        }}
      >
        {colores[estado].mensaje}
      </p>
    </div>
  )
}

export default Semaforo