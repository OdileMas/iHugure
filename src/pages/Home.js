import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = ({ user }) => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title fade-in-up">
            Welcome to iHugure 🌟
          </h1>
          <p className="hero-subtitle fade-in-up">
            Empowering Girls to Break Barriers in Tech
          </p>
          <p className="hero-message fade-in-up">
            You ARE capable. You ARE brilliant. You BELONG in tech.
          </p>
          
          {user ? (
            <Link to="/dashboard" className="btn btn-large btn-white fade-in-up">
              Go to Your Dashboard
            </Link>
          ) : (
            <Link to="/signup" className="btn btn-large btn-white fade-in-up">
              Start Your Coding Journey Today
            </Link>
          )}
        </div>

        <div className="hero-image fade-in-up">
          <div className="hero-illustration">
            <div className="code-window">
              <div className="window-header">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="window-body">
                <p><span className="keyword">const</span> <span className="variable">future</span> = <span className="string">"bright"</span>;</p>
                <p><span className="keyword">let</span> <span className="variable">dreams</span> = <span className="string">"unlimited"</span>;</p>
                <p><span className="function">achieve</span>(<span className="variable">dreams</span>);</p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card fade-in-up">
              <div className="stat-icon">🎓</div>
              <h3 className="stat-number">6</h3>
              <p className="stat-label">Comprehensive Courses</p>
            </div>
            <div className="stat-card fade-in-up">
              <div className="stat-icon">👩‍💻</div>
              <h3 className="stat-number">100+</h3>
              <p className="stat-label">Girls Empowered</p>
            </div>
            <div className="stat-card fade-in-up">
              <div className="stat-icon">💼</div>
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Projects Built</p>
            </div>
            <div className="stat-card fade-in-up">
              <div className="stat-icon">🌟</div>
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Supportive Community</p>
            </div>
          </div>
        </div>
      </section>
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose iHugure?</h2>
          
          <div className="features-grid">
            <div className="feature-card fade-in-up">
              <div className="feature-icon">🚀</div>
              <h3>You Belong Here</h3>
              <p>The tech world needs your unique perspective, creativity, and brilliance. You are not an outsider—you are exactly where you're meant to be.</p>
            </div>

            <div className="feature-card fade-in-up">
              <div className="feature-icon">💡</div>
              <h3>Intelligence Has No Gender</h3>
              <p>Some of the greatest programmers in history were women. Ada Lovelace, Grace Hopper, and now YOU. You're following in legendary footsteps.</p>
            </div>

            <div className="feature-card fade-in-up">
              <div className="feature-icon">📚</div>
              <h3>Learn at Your Pace</h3>
              <p>Start where you are. Every expert was once a beginner. Your journey is unique, and every small step forward is a victory.</p>
            </div>

            <div className="feature-card fade-in-up">
              <div className="feature-icon">🤝</div>
              <h3>Supportive Community</h3>
              <p>Join a community of girls and women supporting each other, learning together, and proving we can do anything we set our minds to.</p>
            </div>

            <div className="feature-card fade-in-up">
              <div className="feature-icon">🎯</div>
              <h3>Real-World Projects</h3>
              <p>Build apps, create websites, analyze data, or change the world with AI—your dreams are valid and achievable.</p>
            </div>

            <div className="feature-card fade-in-up">
              <div className="feature-icon">✨</div>
              <h3>You Are Enough</h3>
              <p>Right now, exactly as you are, you have what it takes. Doubt is normal, but it's not truth. You are capable and brilliant.</p>
            </div>
          </div>
        </div>
      </section>

    
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Your Journey?</h2>
          <p>Join thousands of girls who are changing their lives through code.</p>
          {user ? (
            <Link to="/courses" className="btn btn-large btn-white">
              Explore Courses
            </Link>
          ) : (
            <Link to="/signup" className="btn btn-large btn-white">
              Sign Up for Free
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;