import { useState } from "react";

function TituloVariable() {
    const [tamano, setTamanho] = useState(20);

    const aumentar = () => {
        if (tamano < 60) setTamanho(tamano + 4)
    }

    const disminuir = () => {
        if (tamano > 10) setTamanho(tamano - 4);
    }


      return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif", textAlign: "center" }}>

      <h2 style={{ fontSize: `${tamano}px`, transition: "font-size 0.3s ease" }}>
        Hola, soy un título
      </h2>

      <p style={{ color: "#888", marginBottom: "16px" }}>
        Tamaño actual: {tamano}px
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
        <button
          onClick={disminuir}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            cursor: "pointer",
            backgroundColor: "#f8d7da",
          }}
        >
          A-
        </button>

        <button
          onClick={aumentar}
          style={{
            padding: "10px 20px",
            fontSize: "18px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            cursor: "pointer",
            backgroundColor: "#d4edda",
          }}
        >
          A+
        </button>
      </div>

    </div>
  )
}
export default TituloVariable;