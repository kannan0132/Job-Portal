import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const JobList = () => {
    const [searchParams] = useSearchParams();
    const [jobs, setJobs] = useState([]);
    const [filters, setFilters] = useState({
        keyword: searchParams.get('keyword') || '',
        location: searchParams.get('location') || '',
        category: searchParams.get('category') || '',
        sort: 'latest',
    });

    const categories = [
        "Development", "Design", "Data Science", "Marketing",
        "Management", "Sales", "Finance", "HR", "Legal", "Engineering", "Cloud", "Security", "AI/ML", "Mobile"
    ];

    const fetchJobs = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/jobs', { params: filters });
            setJobs(data);
        } catch (err) {
            console.error('Error fetching jobs');
        }
    };

    useEffect(() => {
        fetchJobs();
        // eslint-disable-next-line
    }, [filters.location, filters.category, filters.sort]);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const locations = [...new Set(jobs.map((job) => job.location))].sort();

    return (
        <div className="container job-list-page">
            <div className="search-bar glass">
                <form onSubmit={handleSearch} className="search-form">
                    <input
                        type="text"
                        placeholder="Job title or keyword"
                        value={filters.keyword}
                        onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                    />
                    <select
                        value={filters.location}
                        onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                    >
                        <option value="">All Locations</option>
                        <option value="Remote">Remote</option>
                        {locations.filter(loc => loc !== 'Remote').map(loc => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                    <select
                        value={filters.category}
                        onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                    >
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                    <select
                        value={filters.sort}
                        onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                    >
                        <option value="latest">Latest</option>
                        <option value="salary">Salary (High to Low)</option>
                    </select>
                    <button type="submit" className="btn btn-primary">Search Jobs</button>
                </form>
            </div>

            <div className="jobs-grid">
                {jobs.length > 0 ? (
                    jobs.map((job) => (
                        <div key={job._id} className="job-card glass">
                            <div className="job-card-header">
                                <h3>{job.title}</h3>
                                <span className="job-type">{job.jobType}</span>
                            </div>
                            <p className="company-name">{job.company}</p>
                            <p className="location">{job.location}</p>
                            <p className="job-desc-preview">
                                {job.description
                                    ? job.description.substring(0, 120) + (job.description.length > 120 ? '...' : '')
                                    : 'No description available.'}
                            </p>
                            <div className="job-footer">
                                <span className="salary">{job.salary ? `$${job.salary.toLocaleString()}` : 'Negotiable'}</span>
                                <Link to={`/jobs/${job._id}`} className="btn btn-secondary">Apply Now</Link>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No jobs found.</p>
                )}
            </div>

            <style>{`
        .job-list-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .search-bar { 
            padding: 2.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .search-form { display: grid; grid-template-columns: 1.5fr 1fr 1fr 150px auto; gap: 1.5rem; }
        .search-form input, .search-form select { 
          padding: 1.1rem; 
          border: 1px solid rgba(0, 0, 0, 0.05); 
          border-radius: 1.2rem; 
          background: rgba(255, 255, 255, 0.8); 
          color: var(--slate-900); 
          font-weight: 600; 
          font-size: 0.95rem;
          transition: all 0.3s;
        }
        .search-form input:focus, .search-form select:focus {
          border-color: var(--emerald);
          background: white;
          box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08);
          outline: none;
        }
        .search-form input::placeholder { color: #94a3b8; }
        
        .jobs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 2rem; }
        .job-card { 
          padding: 2.5rem; 
          display: flex; 
          flex-direction: column; 
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1); 
          border-radius: 2.5rem;
          background: rgba(255, 255, 255, 0.7) !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .job-card:hover { 
          transform: translateY(-8px); 
          background: white !important;
          border-color: var(--emerald);
          box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.1);
        }
        .job-card-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; }
        .job-card-header h3 { font-size: 1.4rem; color: var(--slate-900); font-weight: 800; letter-spacing: -0.5px; }
        .job-type { 
          font-size: 0.75rem; 
          background: rgba(16, 185, 129, 0.1); 
          color: var(--emerald); 
          padding: 0.4rem 0.8rem; 
          border-radius: 99px; 
          font-weight: 800; 
          border: 1px solid rgba(16, 185, 129, 0.15); 
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .company-name { font-weight: 700; color: var(--emerald); margin-bottom: 0.5rem; font-size: 1.1rem; }
        .location { color: #64748b; font-size: 0.95rem; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 0.5rem; font-weight: 500; }
        .job-desc-preview { 
          font-size: 1rem; 
          color: #64748b; 
          margin-bottom: 2rem; 
          line-height: 1.6; 
          display: -webkit-box; 
          -webkit-line-clamp: 3; 
          -webkit-box-orient: vertical; 
          overflow: hidden; 
        }
        .job-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; }
        .salary { font-weight: 800; color: var(--slate-900); font-size: 1.2rem; }
        .btn-secondary { 
          background: rgba(168, 85, 247, 0.1); 
          border: 1.5px solid rgba(168, 85, 247, 0.2); 
          color: var(--amethyst); 
          font-size: 0.9rem; 
          padding: 0.6rem 1.2rem; 
          border-radius: 99px;
          font-weight: 800;
          transition: all 0.3s;
        }
        .btn-secondary:hover {
          background: var(--amethyst);
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 10px 20px -5px rgba(168, 85, 247, 0.4);
        }
      `}</style>
        </div>
    );
};

export default JobList;
