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
        .job-list-page { padding-top: 2rem; }
        .search-bar { padding: 1.5rem; margin-bottom: 2rem; }
        .search-form { display: grid; grid-template-columns: 1.5fr 1fr 1fr 150px auto; gap: 1rem; }
        .search-form input, .search-form select { padding: 0.75rem; border: 1px solid rgba(255, 255, 255, 0.3); border-radius: 0.5rem; background: rgba(30, 41, 59, 0.6); color: white; font-weight: 500; }
        .search-form input::placeholder { color: var(--gray); opacity: 0.8; }
        
        .jobs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem; }
        .job-card { padding: 1.5rem; display: flex; flex-direction: column; transition: transform 0.2s; }
        .job-card:hover { transform: translateY(-5px); }
        .job-card-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 0.5rem; }
        .job-type { font-size: 0.75rem; background: rgba(0, 121, 107, 0.1); color: #2dd4bf; padding: 0.25rem 0.5rem; border-radius: 4px; font-weight: 600; border: 1px solid rgba(0, 121, 107, 0.2); }
        .company-name { font-weight: 600; color: var(--primary); margin-bottom: 0.25rem; }
        .location { color: var(--gray); font-size: 0.9rem; margin-bottom: 0.5rem; }
        .job-desc-preview { font-size: 0.9rem; color: #94a3b8; margin-bottom: 1.5rem; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; opacity: 0.8; }
        .job-footer { margin-top: auto; display: flex; justify-content: space-between; align-items: center; }
        .salary { font-weight: 700; color: #f8fafc; }
        .btn-secondary { background: none; border: 1px solid var(--primary); color: var(--primary); font-size: 0.9rem; padding: 0.5rem 1rem; }
      `}</style>
        </div>
    );
};

export default JobList;
