import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="badge">Secure Digital Election Platform</span>

          <h1>Online Voting System</h1>

          <p>
            Conduct secure, transparent and reliable elections through a modern
            digital voting platform designed for efficiency, accessibility and
            trust.
          </p>

          <div className="hero-buttons">
            <a href="/register" className="primary-btn">
              Register
            </a>

            <a href="/login" className="secondary-btn">
              Login
            </a>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">🔒</div>

          <h3>Secure Authentication</h3>

          <p>
            Advanced authentication ensures that every voter can vote safely and
            securely.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⚡</div>

          <h3>Fast Vote Processing</h3>

          <p>
            Votes are recorded instantly with optimized performance and
            reliability.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>

          <h3>Transparent Results</h3>

          <p>
            Accurate vote counting with trusted and transparent result
            generation.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
