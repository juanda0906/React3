import { useState } from "react"
import "./Chat.css"

function ComponenteHijo({ mensajePadre, onEnviarMensaje }) {
  const [mensaje, setMensaje] = useState("")

  const enviar = () => {
    if (mensaje.trim() === "") return
    onEnviarMensaje(mensaje)
  }

  return (
    <div className="componente">
      <h3>Child Component</h3>

      <div className="campo-mensaje">
        <label>Enter a Message:</label>
        <input
          type="text"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
      </div>

      <button className="btn-enviar" onClick={enviar}>
        Send Message To Parent
      </button>

      <p className="mensaje-recibido">
        Message from parent:: <strong>{mensajePadre}</strong>
      </p>
    </div>
  )
}

export default ComponenteHijo