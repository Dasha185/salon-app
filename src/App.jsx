import './App.css'

function App() {
  const salonName = "AURELIA";
  const slogan = "Красота в отточенной форме";

  return (
    <div className="app-container">
      <nav className="nav">
        <div className="logo">{salonName}</div>
        <div className="nav-links">
          <a href="">Услуги</a>
          <a href="">Мастера</a>
          <a href="">Контакты</a>
        </div>
      </nav>

      <main className="hero-section">
        <div className="hero-content">
          <h1>{slogan}</h1>
          <p>
            Профессиональный уход, талантливые мастера и атмосфера уюта.
            Подчеркните свою естественную красоту в нашем салоне.
          </p>
          <button className="button">Записаться онлайн</button>
        </div>
      </main>
    </div>
  )
}

export default App