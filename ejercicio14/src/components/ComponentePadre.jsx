import { useState } from "react"
import ComponenteHijo from "./ComponenteHijo"
import "./Chat.css"

function ComponentePadre() {
  const [mensajeParaHijo, setMensajeParaHijo]   = useState("")
  const [mensajeDelHijo, setMensajeDelHijo]     = useState("")
  const [inputPadre, setInputPadre]             = useState("")

  const enviarAlHijo = () => {
    if (inputPadre.trim() === "") return
    setMensajeParaHijo(inputPadre)
  }

  const recibirDelHijo = (mensaje) => {
    setMensajeDelHijo(mensaje)
  }

  return (
    <div className="chat-contenedor">
      <div className="componente">
        <h3>Parent Component</h3>

        <div className="campo-mensaje">
          <label>Enter a Message:</label>
          <input
            type="text"
            value={inputPadre}
            onChange={(e) => setInputPadre(e.target.value)}
          />
        </div>

        <button className="btn-enviar" onClick={enviarAlHijo}>
          Send Message To Child
        </button>

        <p className="mensaje-recibido">
          Message from Child:: <strong>{mensajeDelHijo}</strong>
        </p>
      </div>

      <ComponenteHijo
        mensajePadre={mensajeParaHijo}
        onEnviarMensaje={recibirDelHijo}
      />
    </div>
  )
}

export default ComponentePadre