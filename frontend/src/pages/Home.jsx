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
          position: relative;
          min-height: 100vh;
          padding-top: 4rem;
          display: flex;
          flex-direction: column;
          gap: 6rem;
          padding-bottom: 6rem;
          z-index: 1;
        }

        .home-page::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.9)), url('/assets/home_bg_dark.png') no-repeat center center fixed;
          background-size: cover;
          z-index: -2;
        }

        .hero-section {
          padding: 8rem 2rem;
          text-align: center;
          border-radius: 3rem;
          max-width: 1100px;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }

        .hero-title {
          font-size: 5rem;
          font-weight: 900;
          line-height: 1;
          margin-bottom: 2rem;
          color: #f8fafc;
          letter-spacing: -2px;
        }

        .text-gradient {
          background: linear-gradient(135deg, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 20px rgba(56, 189, 248, 0.3));
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: #cbd5e1;
          max-width: 700px;
          margin: 0 auto 3.5rem;
          line-height: 1.5;
          font-weight: 500;
        }

        .hero-actions {
          display: flex;
          gap: 2rem;
          justify-content: center;
        }

        .btn-lg {
          padding: 1.25rem 3rem;
          font-size: 1.2rem;
          font-weight: 700;
          border-radius: 99px;
          box-shadow: 0 10px 20px -5px rgba(56, 189, 248, 0.4);
        }
        
        /* Adjust primary button globally if needed, or override here */
        .btn-primary {
            background-color: #4f46e5; /* Keep or adjust to match theme */
        }

        .btn-outline {
          border: 2px solid #38bdf8;
          color: #38bdf8;
          transition: all 0.3s;
          background: rgba(15, 23, 42, 0.5);
          backdrop-filter: blur(10px);
        }

        .btn-outline:hover {
          background: #38bdf8;
          color: #0f172a;
          transform: translateY(-2px);
          box-shadow: 0 0 20px rgba(56, 189, 248, 0.4);
        }

        .home-secondary-bg {
          display: flex;
          flex-direction: column;
          gap: 6rem;
          padding: 4rem 2rem;
          border-radius: 4rem;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          margin: 0 2rem;
        }

        .stats-section {
          display: flex;
          justify-content: center;
          gap: 3rem;
          flex-wrap: wrap;
        }

        .stat-card {
          padding: 3rem 2rem;
          text-align: center;
          width: 250px;
          border-radius: 2rem;
          transition: all 0.3s;
          background: rgba(30, 41, 59, 0.6) !important;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stat-card:hover { 
            background: rgba(56, 189, 248, 0.1) !important; 
            transform: translateY(-5px); 
            border-color: #38bdf8;
        }

        .stat-card h3 {
          font-size: 3.5rem;
          color: #38bdf8;
          margin-bottom: 0.5rem;
          font-weight: 900;
          text-shadow: 0 0 20px rgba(56, 189, 248, 0.3);
        }
        
        .stat-card p { font-weight: 600; color: #cbd5e1; }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .feature-card {
          padding: 3.5rem 2.5rem;
          text-align: center;
          border-radius: 3rem;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(30, 41, 59, 0.6) !important;
        }

        .feature-card:hover {
          transform: translateY(-15px);
          background: rgba(30, 41, 59, 0.9) !important;
          box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
          border-color: #818cf8;
        }

        .feature-icon {
          font-size: 4rem;
          margin-bottom: 2rem;
          display: inline-block;
          filter: drop-shadow(0 0 15px rgba(255,255,255,0.2));
        }

        .feature-card h4 {
          font-size: 1.75rem;
          margin-bottom: 1.5rem;
          color: #f8fafc;
          font-weight: 800;
        }

        .feature-card p {
          color: #94a3b8;
          line-height: 1.8;
          font-size: 1.1rem;
        }

        .categories-section { text-align: center; margin-bottom: 2rem; }
        .categories-section h2 { font-size: 2.5rem; margin-bottom: 2rem; color: #f8fafc; }
        .categories-list { display: flex; flex-wrap: wrap; justify-content: center; gap: 1rem; }
        .category-pill { 
            padding: 1rem 2.5rem; 
            color: #cbd5e1; 
            font-weight: 600; 
            transition: all 0.3s; 
            border-radius: 99px; 
            text-decoration: none;
            background: rgba(30, 41, 59, 0.6) !important;
            font-size: 1.1rem;
        }
        .category-pill:hover { 
            background: var(--primary) !important; 
            color: white; 
            transform: translateY(-3px); 
            box-shadow: 0 10px 20px -5px rgba(99, 102, 241, 0.4);
        }
      `}</style>
    </div>
  );
};

export default Home;
