import { useState } from "react"
import "./Encuesta.css"

const estadoInicial = {
  satisfaccion: "",
  recomienda: "",
  comentarios: "",
}

const etiquetasSatisfaccion = {
  1: "Muy insatisfecho 😞",
  2: "Insatisfecho 🙁",
  3: "Neutral 😐",
  4: "Satisfecho 🙂",
  5: "Muy satisfecho 😄",
}

function Encuesta() {
  const [form, setForm] = useState(estadoInicial)
  const [enviado, setEnviado] = useState(false)

  const manejarCambio = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const manejarEnvio = () => {
    if (!form.satisfaccion || !form.recomienda) {
      alert("Por favor completa todos los campos obligatorios.")
      return
    }
    console.log("📋 Resultados de la encuesta:")
    console.log("Satisfacción:", form.satisfaccion, "/ 5")
    console.log("¿Recomienda el servicio?:", form.recomienda)
    console.log("Comentarios:", form.comentarios || "Sin comentarios")
    setEnviado(true)
  }

  const manejarReset = () => {
    setForm(estadoInicial)
    setEnviado(false)
  }

  return (
    <div className="encuesta-contenedor">
      <h2 className="encuesta-titulo">Encuesta de satisfacción</h2>
      <p className="encuesta-subtitulo">Tu opinión es muy importante para nosotros</p>

      {/* Pregunta 1 - Satisfacción */}
      <div className="seccion">
        <label className="campo-label">
          ¿Qué tan satisfecho estás? <span>*</span>
        </label>

        <div className="radio-opciones">
          {[1, 2, 3, 4, 5].map((num) => (
            <label
              key={num}
              className={`radio-opcion ${form.satisfaccion === String(num) ? "activo" : ""}`}
            >
              <input
                type="radio"
                name="satisfaccion"
                value={num}
                checked={form.satisfaccion === String(num)}
                onChange={manejarCambio}
              />
              <span>{num} — {etiquetasSatisfaccion[num]}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Pregunta 2 - Recomendación */}
      <div className="seccion">
        <label className="campo-label">
          ¿Recomendarías este servicio? <span>*</span>
        </label>

        <select
          name="recomienda"
          value={form.recomienda}
          onChange={manejarCambio}
          className="select-campo"
        >
          <option value="">-- Selecciona una opción --</option>
          <option value="si">Sí, definitivamente</option>
          <option value="talvez">Tal vez</option>
          <option value="no">No</option>
        </select>
      </div>

      {/* Pregunta 3 - Comentarios */}
      <div className="seccion">
        <label className="campo-label">Comentarios adicionales</label>
        <textarea
          name="comentarios"
          value={form.comentarios}
          onChange={manejarCambio}
          placeholder="Escribe aquí tus comentarios (opcional)..."
          rows={4}
          className="textarea-campo"
        />
      </div>

      {/* Botones */}
      <div className="botones">
        <button className="btn-enviar" onClick={manejarEnvio}>
          Enviar encuesta
        </button>
        <button className="btn-reset" onClick={manejarReset}>
          Resetear
        </button>
      </div>

      {/* Mensaje de éxito */}
      {enviado && (
        <div className="mensaje-exito">
          <p>¡Gracias por tu respuesta! 🎉</p>
          <p>Revisa la consola para ver los resultados.</p>
        </div>
      )}
    </div>
  )
}

export default Encuesta