import { useState } from "react"

function Tarea() {
  const [tareas, setTareas] = useState([
    { id: 1, texto: "Estudiar componentes de React", completada: false },
    { id: 2, texto: "Practicar el uso de props", completada: false },
    { id: 3, texto: "Entender el hook useState", completada: false },
    { id: 4, texto: "Hacer ejercicios de eventos", completada: false },
    { id: 5, texto: "Repasar funciones flecha", completada: false },
  ])

  const marcarTarea = (id) => {
    setTareas(tareas.map((tarea) =>
      tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
    ))
  }

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h2>Mi lista de tareas</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tareas.map((tarea) => (
          <li
            key={tarea.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px",
              marginBottom: "8px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              backgroundColor: tarea.completada ? "#d4edda" : "#fff",
              color: tarea.completada ? "green" : "#333",
              textDecoration: tarea.completada ? "line-through" : "none",
            }}
          >
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => marcarTarea(tarea.id)}
            />
            {tarea.texto}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Tarea