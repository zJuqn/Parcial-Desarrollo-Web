import './Favoritos.css'

function Favoritos() {
  const favoritos = [
    {
      id: 1,
      titulo: 'Inteligencia Artificial',
      descripcion: 'Me gustaria aprender más sobre modelos de IA, machine learning y automatización de procesos.',
      icono: 'ai',
    },
    {
      id: 2,
      titulo: 'Cloud Computing',
      descripcion: 'Quiero aprender a desplegar aplicaciones en la nube utilizando servicios modernos y escalables.',
      icono: 'cloud',
    },
    {
      id: 3,
      titulo: 'Ciberseguridad',
      descripcion: 'Me interesa conocer técnicas de protección de datos, hacking ético y seguridad informática.',
      icono: 'security',
    },
  ]

  return (
    <div className="favoritos-page">
      <div className="favoritos-container">
        <div className="favoritos-header">
          <h2 className="favoritos-subtitle">Materia Favorita</h2>
          <h1 className="favoritos-main-title">Desarrollo de Aplicaciones Web</h1>
          <p className="favoritos-intro">
            Esta materia me gusta porque permite crear aplicaciones modernas, dinámicas e interactivas. Además, combina diseño, lógica y creatividad para construir soluciones reales.
          </p>
        </div>

        <div className="favoritos-why">
          <h3 className="favoritos-why-title">¿Por qué me gusta?</h3>
          <p className="favoritos-why-text">
            Me interesa el desarrollo web porque constantemente aparecen nuevas tecnologías y herramientas. También me gusta poder diseñar interfaces atractivas y mejorar la experiencia de los usuarios.
          </p>
        </div>

        <div className="favoritos-learning-section">
          <h2 className="favoritos-learning-title">Cosas que me gustaría aprender</h2>
          
          <div className="favoritos-cards">
            {favoritos.map((favorito) => (
              <div key={favorito.id} className="favorito-card">
                <div className="favorito-icon-container">
                  <IconoFavorito tipo={favorito.icono} />
                </div>
                <h3 className="favorito-titulo">{favorito.titulo}</h3>
                <p className="favorito-descripcion">{favorito.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function IconoFavorito({ tipo }) {
  if (tipo === 'ai') {
    return (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="aiGradient" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#FF00FF" />
            <stop offset="100%" stopColor="#0052CC" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#aiGradient)" rx="20" />
        <text x="50" y="60" fontSize="40" fontWeight="bold" fill="white" textAnchor="middle" dominantBaseline="middle">
          AI
        </text>
      </svg>
    )
  }

  if (tipo === 'cloud') {
    return (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cloudGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0066FF" />
            <stop offset="100%" stopColor="#0052CC" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#cloudGradient)" rx="20" />
        <path d="M 25 60 Q 25 50 35 50 Q 40 40 50 40 Q 65 40 70 50 Q 80 50 80 60 Q 80 75 50 75 Q 25 75 25 60" fill="white" opacity="0.9" />
        <circle cx="45" cy="65" r="2" fill="#0066FF" opacity="0.7" />
        <circle cx="55" cy="65" r="2" fill="#0066FF" opacity="0.7" />
        <circle cx="50" cy="72" r="2" fill="#0066FF" opacity="0.7" />
      </svg>
    )
  }

  if (tipo === 'security') {
    return (
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="secGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0052CC" />
            <stop offset="100%" stopColor="#003D99" />
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#secGradient)" rx="20" />
        <path d="M 50 25 L 30 35 L 30 50 Q 30 70 50 80 Q 70 70 70 50 L 70 35 Z" fill="white" opacity="0.9" />
        <path d="M 45 50 L 48 55 L 58 45" stroke="#0052CC" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
}

export default Favoritos
