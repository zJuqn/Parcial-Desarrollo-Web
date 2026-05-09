import { useState } from 'react'
import './Materias.css'

function Materias() {
  const materias = [
    {
      id: 1,
      nombre: 'Cálculo Vectorial',
      descripcion: 'Es la extensión del cálculo de una sola variable al espacio tridimensional. Te enfocarás en el estudio de campos vectoriales, derivadas parciales, integrales múltiples y teoremas fundamentales como los de Green, Stokes y Gauss. Es la base matemática para entender fenómenos físicos complejos.',
    },
    {
      id: 2,
      nombre: 'Programación II',
      descripcion: 'En esta etapa sueles profundizar en el Paradigma de Objetos (POO). Aprenderás a estructurar software mediante clases, herencia, polimorfismo y encapsulamiento. El objetivo es que pases de escribir scripts lineales a desarrollar sistemas modulares, escalables y fáciles de mantener.',
    },
    {
      id: 3,
      nombre: 'Desarrollo Web',
      descripcion: 'Cubre la creación de aplicaciones que viven en el navegador. Se divide generalmente en Frontend (HTML5, CSS3, JavaScript) para la interfaz de usuario, y Backend (servidores, bases de datos y APIs) para la lógica de procesamiento. Te permite conectar tus programas con usuarios reales en internet.',
    },
    {
      id: 4,
      nombre: 'Sistemas Operativos',
      descripcion: 'Aquí exploras qué sucede "bajo el capó" de la computadora. Estudiarás cómo el software gestiona el hardware: administración de memoria, gestión de procesos (hilos), sistemas de archivos y seguridad. Es crucial para entender cómo optimizar el rendimiento de cualquier aplicación.',
    },
    {
      id: 5,
      nombre: 'Probabilidad y Estadística',
      descripcion: 'Se centra en el análisis de la incertidumbre y la toma de decisiones basada en datos. Aprenderás desde distribuciones de probabilidad hasta pruebas de hipótesis y modelos de regresión. Es una materia fundamental para campos modernos como la Inteligencia Artificial y el análisis de datos.',
    },
    {
      id: 6,
      nombre: 'Electromagnetismo',
      descripcion: 'Estudia la interacción entre partículas cargadas y los campos eléctricos y magnéticos. Analizarás leyes fundamentales (como las de Gauss, Ampère y Faraday) para entender cómo funciona la electricidad, el magnetismo y las ondas electromagnéticas, base de toda la tecnología de comunicaciones actual.',
    },
    {
      id: 7,
      nombre: 'Proyecto Integrador I',
      descripcion: 'Es el espacio donde aplicas los conocimientos de las materias anteriores para resolver un problema real. Aquí el enfoque no es solo técnico, sino también de gestión de proyectos, investigación y documentación, unificando la teoría en un producto o prototipo funcional.',
    },
  ]

  const [materiasSeleccionada, setMateriasSeleccionada] = useState(materias[0])

  return (
    <div className="materias-page">
      <div className="materias-container">
        <aside className="materias-sidebar">
          {materias.map((materia) => (
            <button
              key={materia.id}
              className={`materia-button ${materiasSeleccionada.id === materia.id ? 'active' : ''}`}
              onClick={() => setMateriasSeleccionada(materia)}
            >
              {materia.nombre}
            </button>
          ))}
        </aside>

        <main className="materias-content">
          <h2 className="materias-title">{materiasSeleccionada.nombre}</h2>
          <p className="materias-description">{materiasSeleccionada.descripcion}</p>
        </main>
      </div>
    </div>
  )
}

export default Materias
