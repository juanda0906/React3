import './App.css'
import Producto from './components/Producto'

function App() {
  const productos = [
    {
      id: 1,
      nombre: "Laptop Lenovo",
      precio: 2800000,
      descripcion: "Procesador Intel i5, 8GB RAM, 256GB SSD. Ideal para trabajo y estudio.",
    },
    {
      id: 2,
      nombre: "Mouse Inalámbrico",
      precio: 85000,
      descripcion: "Conexión USB, batería de larga duración y diseño ergonómico.",
    },
    {
      id: 3,
      nombre: "Teclado Mecánico",
      precio: 220000,
      descripcion: "Switches azules, retroiluminación RGB y construcción compacta.",
    },
    {
      id: 4,
      nombre: "Monitor 24 pulgadas",
      precio: 750000,
      descripcion: "Resolución Full HD, 75Hz, panel IPS con colores vibrantes.",
    },
  ]

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
        Tienda en línea
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {productos.map((p) => (
          <Producto
            key={p.id}
            nombre={p.nombre}
            precio={p.precio}
            descripcion={p.descripcion}
          />
        ))}
      </div>
    </div>
  )
}

export default App