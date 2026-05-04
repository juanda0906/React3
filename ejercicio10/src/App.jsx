import './App.css'
import TablaProductos from './components/TablaProductos'

function App() {
  const productos = [
    { id: 1, nombre: "Laptop Lenovo",       categoria: "Computadores", precio: 2800000, disponible: true  },
    { id: 2, nombre: "Mouse Inalámbrico",   categoria: "Accesorios",   precio: 85000,   disponible: true  },
    { id: 3, nombre: "Teclado Mecánico",    categoria: "Accesorios",   precio: 220000,  disponible: false },
    { id: 4, nombre: "Monitor 24 pulgadas", categoria: "Monitores",    precio: 750000,  disponible: true  },
    { id: 5, nombre: "Audífonos Bluetooth", categoria: "Audio",        precio: 180000,  disponible: false },
    { id: 6, nombre: "Webcam Full HD",      categoria: "Accesorios",   precio: 130000,  disponible: true  },
    { id: 7, nombre: "Silla Gamer",         categoria: "Muebles",      precio: 950000,  disponible: false },
    { id: 8, nombre: "Disco Duro 1TB",      categoria: "Almacenamiento",precio: 210000, disponible: true  },
  ]

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "8px" }}>
        Listado de productos
      </h2>
      <p style={{ textAlign: "center", color: "#888", marginBottom: "24px" }}>
        {productos.filter((p) => p.disponible).length} disponibles —{" "}
        {productos.filter((p) => !p.disponible).length} no disponibles
      </p>

      <TablaProductos productos={productos} />
    </div>
  )
}

export default App