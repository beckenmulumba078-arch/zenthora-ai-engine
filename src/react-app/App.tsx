import './App.css'

function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <h1 className="logo">ZENTHORA</h1>

        <div className="nav-links">
          <a href="#home">Accueil</a>
          <a href="#products">Produits</a>
          <a href="#services">Services</a>
          <a href="#about">À propos</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-button">
          Espace client
        </button>
      </nav>

      <main id="home" className="hero">
        <p className="tagline">
          TECHNOLOGY • INNOVATION • FUTURE
        </p>

        <h2>
          Nous construisons
          <br />
          <span>les technologies de demain.</span>
        </h2>

        <p className="description">
          ZENTHORA est une entreprise technologique internationale
          spécialisée dans le développement de logiciels,
          d'applications mobiles et de solutions numériques innovantes.
        </p>

        <div className="hero-buttons">
          <a href="#products" className="primary-button">
            Découvrir nos produits
          </a>

          <a href="#about" className="secondary-button">
            Notre vision
          </a>
        </div>
      </main>

      <section id="products" className="section">
        <h2>Nos produits</h2>
        <p>Des solutions numériques conçues pour l'avenir.</p>
      </section>

      <section id="services" className="section">
        <h2>Nos services</h2>
        <p>Logiciels, applications mobiles et technologies innovantes.</p>
      </section>

      <section id="about" className="section">
        <h2>À propos de ZENTHORA</h2>
        <p>Notre ambition est de rendre la technologie accessible au monde entier.</p>
      </section>

      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Construisons ensemble les technologies de demain.</p>
      </section>

      <footer>
        © 2026 ZENTHORA. Tous droits réservés.
      </footer>

    </div>
  )
}

export default App
