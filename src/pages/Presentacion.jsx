import './Presentacion.css'
import pocoyoGif from '../pocoyo.gif'

function Presentacion() {
  return (
    <div className="presentacion-page">
      <div className="presentacion-container">
        <div className="presentacion-content">
          <h1 className="presentacion-greeting">Hola</h1>
          <div className="presentacion-info">
            <h2 className="presentacion-name">Soy Juan Jose Coronel Perez (192643) y Luis Miguel Verjel Rojas (192570)</h2>
            <p className="presentacion-role">Estudiante de Ing. Sistemas</p>
          </div>
        </div>

        <div className="presentacion-visual">
          <div className="character-avatar">
            <img src={pocoyoGif} alt="Pocoyo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }} />
          </div>
        </div>
      </div>

      <div className="commitments-section">
        <h3 className="commitments-title">Mis Compromisos en la materia</h3>
        <div className="commitments-grid">
          <div className="commitment-item">
            <div className="commitment-number">01 - Adopción de la "Mentalidad de Aprendizaje Continuo"</div>
            <p className="commitment-text">
              El desarrollo web no es una disciplina estática. Lo que hoy es un estándar (como un framework específico), mañana puede ser reemplazado.<br></br>
            El compromiso: No te limites a lo que veas en clase. Dedica al menos una hora a la semana a leer documentación oficial (como MDN Web Docs) o a explorar nuevas tendencias en el ecosistema de lenguajes y herramientas.
            </p>
          </div>
          <div className="commitment-item">
            <div className="commitment-number">02 - Priorizar la Práctica sobre la Teoría (Build to Learn)</div>
            <p className="commitment-text">
              Puedes leer diez libros sobre CSS o JavaScript, pero no entenderás realmente cómo interactúan hasta que los elementos "se rompan" en tu navegador.<br></br>
              El compromiso: Por cada concepto teórico aprendido, realizarás un pequeño ejercicio práctico. Si aprendes sobre Flexbox, construye una barra de navegación; si aprendes sobre formularios, crea una página de registro funcional. La memoria muscular en el código es vital.
            </p>
          </div>
          <div className="commitment-item">
            <div className="commitment-number">03 - Compromiso con la Calidad y la Accesibilidad</div>
            <p className="commitment-text">
              Un buen desarrollador web no solo hace que las cosas "se vean bien", sino que funcionen para todos y sean fáciles de mantener.<br></br>

El compromiso: Escribirás código limpio y semántico. Esto implica usar las etiquetas correctas y asegurarte de que tus sitios sean responsivos, es decir, que se adapten perfectamente tanto a una computadora de escritorio como a un dispositivo móvil.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Presentacion
