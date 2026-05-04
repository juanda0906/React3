import './App.css'
import CajaColor from './components/CajaColor'

function App() {
  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Cajas con color dinámico</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <CajaColor color="#d4edda" titulo="Caja verde" />
        <CajaColor color="#d1ecf1" titulo="Caja azul" />
        <CajaColor color="#f8d7da" titulo="Caja roja" />
        <CajaColor color="#fff3cd" titulo="Caja amarilla" />
        <CajaColor titulo="Caja por defecto" />
      </div>
    </div>
  )
}

export default App