import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="home-page">
      <div className="home-bg-overlay"></div>
      <section className="hero-section glass">
        <div className="hero-content">
          <h1 className="hero-title">Your Future Starts <span className="text-gradient">Here</span></h1>
          <p className="hero-subtitle">
            Unlock your potential with direct access to industry-leading companies. Explore over 1,000+ verified active listings and find the perfect role that matches your skills and career aspirations.
          </p>
          <div className="hero-actions">
            {!user ? (
              <>
                <Link to="/login" className="btn btn-primary btn-lg">Login to Apply</Link>
                <Link to="/register" className="btn btn-outline btn-lg">Join as Job Seeker</Link>
              </>
            ) : (
              <Link to="/browse-jobs" className="btn btn-primary btn-lg">Browse All Jobs</Link>
            )}
          </div>
        </div>
      </section>

      <div className="home-secondary-bg">
        <section className="stats-section">
          <div className="stat-card glass">
            <h3>500+</h3>
            <p>Companies</p>
          </div>
          <div className="stat-card glass">
            <h3>10k+</h3>
            <p>Active Jobs</p>
          </div>
          <div className="stat-card glass">
            <h3>5k+</h3>
            <p>Success Stories</p>
          </div>
        </section>

        <section className="categories-section">
          <h2>Popular Categories</h2>
          <div className="categories-list">
            {['Development', 'Design', 'Data Science', 'DevOps', 'Security', 'AI/ML', 'Cloud', 'Mobile'].map(cat => (
              <Link to={`/browse-jobs?category=${cat}`} key={cat} className="category-pill glass">
                {cat}
              </Link>
            ))}
          </div>
        </section>

        <section className="features-grid">
          <Link to="/browse-jobs" className="feature-card glass">
            <div className="feature-icon">🚀</div>
            <h4>Quick Apply</h4>
            <p>Instantly apply to top-tier roles with your unified profile. Skip the repetitive forms and get your resume directly in front of recruiters with a single click.</p>
          </Link>
          <Link to={user ? "/dashboard" : "/login"} className="feature-card glass">
            <div className="feature-icon">📊</div>
            <h4>Track Progress</h4>
            <p>Gain full visibility into your recruitment journey. Track application views, interview requests, and status updates in real-time via your personalized analytics dashboard.</p>
          </Link>
          <Link to="/browse-jobs" className="feature-card glass">
            <div className="feature-icon">🛡️</div>
            <h4>Verified Roles</h4>
            <p>Your career safety is our priority. Our admin team manually verifies every company and job listing to ensure you only apply to legitimate, high-quality opportunities.</p>
          </Link>
        </section>
      </div>

      <style>{`
        .home-page {
          --emerald: #10b981;
          --amethyst: #a855f7;
          --slate-900: #0f172a;
          --slate-800: #1e293b;
          
          position: relative;
          min-height: 100vh;
          padding-top: 4rem;
          display: flex;
          flex-direction: column;
          gap: 6rem;
          padding-bottom: 6rem;
          z-index: 1;
          color: var(--slate-800);
        }

        .home-page::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(rgba(248, 250, 252, 0.9), rgba(248, 250, 252, 0.95)), url('/assets/job-applicants-bg.jpg') no-repeat center center fixed;
          background-size: cover;
          z-index: -2;
        }

        .hero-section {
          padding: 8rem 2rem;
          text-align: center;
          border-radius: 3.5rem;
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.5);
          backdrop-filter: blur(25px);
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }

        .hero-title {
          font-size: 5rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 2rem;
          color: var(--slate-900);
          letter-spacing: -3px;
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--emerald), var(--amethyst));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 15px rgba(16, 185, 129, 0.2));
        }

        .hero-subtitle {
          font-size: 1.4rem;
          color: #64748b;
          max-width: 750px;
          margin: 0 auto 3.5rem;
          line-height: 1.6;
          font-weight: 400;
        }

        .hero-actions {
          display: flex;
          gap: 2rem;
          justify-content: center;
        }

        .btn-lg {
          padding: 1.25rem 3.5rem;
          font-size: 1.1rem;
          font-weight: 700;
          border-radius: 99px;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .btn-primary {
          background: linear-gradient(135deg, var(--emerald), #059669);
          border: none;
          color: white;
          box-shadow: 0 10px 25px -5px rgba(16, 185, 129, 0.4);
        }

        .btn-primary:hover {
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 20px 35px -10px rgba(16, 185, 129, 0.5);
          filter: brightness(1.1);
        }

        .btn-outline {
          border: 1.5px solid rgba(168, 85, 247, 0.3);
          color: var(--amethyst);
          background: rgba(168, 85, 247, 0.03);
          backdrop-filter: blur(10px);
        }

        .btn-outline:hover {
          background: var(--amethyst);
          color: white;
          border-color: var(--amethyst);
          transform: translateY(-3px);
          box-shadow: 0 15px 30px -10px rgba(168, 85, 247, 0.4);
        }

        .home-secondary-bg {
          display: flex;
          flex-direction: column;
          gap: 6rem;
          padding: 4rem 2rem;
          border-radius: 4rem;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(0, 0, 0, 0.03);
          margin: 0 2rem;
        }

        .stats-section {
          display: flex;
          justify-content: center;
          gap: 3rem;
          flex-wrap: wrap;
        }

        .stat-card {
          padding: 3.5rem 2rem;
          text-align: center;
          width: 280px;
          border-radius: 2.5rem;
          transition: all 0.4s;
          background: rgba(255, 255, 255, 0.7) !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }

        .stat-card:hover { 
          background: white !important; 
          transform: translateY(-8px); 
          border-color: rgba(16, 185, 129, 0.2);
          box-shadow: 0 30px 60px -15px rgba(15, 23, 42, 0.1);
        }

        .stat-card h3 {
          font-size: 4rem;
          color: var(--emerald);
          margin-bottom: 0.5rem;
          font-weight: 900;
        }
        
        .stat-card p { font-weight: 700; color: #64748b; letter-spacing: 1px; text-transform: uppercase; font-size: 0.9rem; }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          padding: 4rem 3rem;
          text-align: center;
          border-radius: 3.5rem;
          transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
          border: 1px solid rgba(0,0,0,0.03);
          background: rgba(255, 255, 255, 0.7) !important;
          position: relative;
          overflow: hidden;
          box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }

        .feature-card::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(168, 85, 247, 0.05));
          opacity: 0;
          transition: opacity 0.5s;
        }

        .feature-card:hover {
          transform: translateY(-12px);
          background: white !important;
          box-shadow: 0 40px 80px -20px rgba(15, 23, 42, 0.1);
          border-color: rgba(168, 85, 247, 0.1);
        }

        .feature-card:hover::after { opacity: 1; }

        .feature-icon {
          font-size: 4.5rem;
          margin-bottom: 2.5rem;
          display: inline-block;
          filter: drop-shadow(0 10px 20px rgba(0,0,0,0.1));
        }

        .feature-card h4 {
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
          color: var(--slate-900);
          font-weight: 800;
        }

        .feature-card p {
          color: #64748b;
          line-height: 1.8;
          font-size: 1.1rem;
        }

        .categories-section { text-align: center; margin-bottom: 2rem; }
        .categories-section h2 { font-size: 2.8rem; margin-bottom: 3rem; color: var(--slate-900); font-weight: 800; }
        .categories-list { display: flex; flex-wrap: wrap; justify-content: center; gap: 1.2rem; }
        .category-pill { 
          padding: 1.2rem 3rem; 
          color: #64748b; 
          font-weight: 700; 
          transition: all 0.4s; 
          border-radius: 99px; 
          text-decoration: none;
          background: rgba(255, 255, 255, 0.8) !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          font-size: 1.1rem;
          box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.05);
        }
        .category-pill:hover { 
          background: linear-gradient(135deg, var(--emerald), var(--amethyst)) !important; 
          color: white; 
          transform: translateY(-5px) scale(1.05); 
          box-shadow: 0 15px 30px -5px rgba(16, 185, 129, 0.3);
          border-color: transparent;
        }
      `}</style>
    </div>
  );
};

export default Home;
