import { useState } from 'react';
import './App.css';

function Application() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      {/* ===== HEADER / MENU ===== */}
      <header className="header">
        <div className="logo">ZENTHORA<span>.</span></div>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#accueil">Accueil</a>
          <a href="#apropos">À propos</a>
          <a href="#products">Produits</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
      </header>

      {/* ===== HERO / ACCUEIL ===== */}
      <section id="accueil" className="hero">
        <p className="badge">✦ INNOVATION • TECHNOLOGIE • AVENIR</p>
        <h1>ZENTHORA<br />Le futur commence ici.</h1>
        <p className="hero-text">
          Nous créons des technologies innovantes pour transformer le monde,
          simplifier la vie et aider les entreprises à grandir.
        </p>
        <div className="hero-buttons">
          <a href="#products" className="btn-primary">Découvrir nos produits</a>
          <a href="#contact" className="btn-secondary">Nous contacter</a>
        </div>
        <div className="hero-stats">
          <div><strong>3+</strong><span>Produits</span></div>
          <div><strong>100%</strong><span>Innovation</span></div>
          <div><strong>24/7</strong><span>Vision</span></div>
        </div>
      </section>

      {/* ===== À PROPOS ===== */}
      <section id="apropos" className="section">
        <h2>À propos de Zenthora</h2>
        <p className="section-subtitle">
          Zenthora est une entreprise technologique née d'une vision simple :
          rendre la technologie accessible, utile et puissante pour tous.
        </p>
        <div className="about-grid">
          <div className="about-card">
            <h3>🎯 Notre Mission</h3>
            <p>Simplifier le quotidien grâce à l'intelligence artificielle et aux applications modernes.</p>
          </div>
          <div className="about-card">
            <h3>👁️ Notre Vision</h3>
            <p>Devenir une référence en Afrique et dans le monde dans les solutions numériques innovantes.</p>
          </div>
          <div className="about-card">
            <h3>💎 Nos Valeurs</h3>
            <p>Innovation, qualité, confiance et excellence. Nous ne livrons que ce dont nous sommes fiers.</p>
          </div>
        </div>
      </section>

      {/* ===== TES PRODUITS - JE N'AI RIEN CHANGÉ ICI ===== */}
      <section id="products" className="section">
        <h2>Nos produits</h2>
        <p>Des technologies innovantes pour transformer le monde.</p>

        <div className="products-container">
          <div className="product-card">
            <h3>ZENTHORA AI</h3>
            <p>Des solutions d'intelligence artificielle pour simplifier le quotidien et développer les entreprises.</p>
            <span>Intelligence artificielle</span>
          </div>

          <div className="product-card">
            <h3>ZENTHORA Apps</h3>
            <p>Des applications mobiles modernes pour connecter les personnes et faciliter les activités.</p>
            <span>Applications mobiles</span>
          </div>

          <div className="product-card">
            <h3>ZENTHORA Business</h3>
            <p>Des outils numériques pour aider les entreprises à grandir et à améliorer leurs performances.</p>
            <span>Solutions professionnelles</span>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="section light">
        <h2>Nos services</h2>
        <p>Nous vous accompagnons de l'idée jusqu'au lancement.</p>
        <div className="services-grid">
          <div className="service-card"><h3>🤖 Intelligence Artificielle</h3><p>Chatbots, automatisation, assistants intelligents.</p></div>
          <div className="service-card"><h3>📱 Applications Mobiles</h3><p>Applications Android et iOS rapides et modernes.</p></div>
          <div className="service-card"><h3>🌐 Sites Web</h3><p>Sites vitrines, e-commerce et plateformes professionnelles.</p></div>
          <div className="service-card"><h3>📊 Business Digital</h3><p>Outils de gestion, marketing digital et croissance.</p></div>
        </div>
      </section>

      {/* ===== POURQUOI NOUS ===== */}
      <section className="section">
        <h2>Pourquoi choisir Zenthora ?</h2>
        <div className="why-grid">
          <div><strong>✅ Moderne</strong><p>Design propre et professionnel</p></div>
          <div><strong>⚡ Rapide</strong><p>Performance et rapidité</p></div>
          <div><strong>🔒 Fiable</strong><p>Sécurité et confiance</p></div>
          <div><strong>❤️ Humain</strong><p>À l'écoute de vos besoins</p></div>
        </div>
      </section>

      {/* ===== CONTACT ===== */}
      <section id="contact" className="section light">
        <h2>Contactez-nous</h2>
        <p>Un projet ? Une idée ? Parlons-en.</p>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Merci ! Message envoyé à Zenthora.'); }}>
          <input type="text" placeholder="Votre nom" required />
          <input type="email" placeholder="Votre email" required />
          <textarea placeholder="Votre message..." required></textarea>
          <button type="submit">Envoyer le message</button>
        </form>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <h3>ZENTHORA</h3>
        <p>Des technologies innovantes pour transformer le monde.</p>
        <p className="copyright">© 2026 Zenthora - Tous droits réservés</p>
      </footer>
    </div>
  );
}

export default Application;
export { Application };
