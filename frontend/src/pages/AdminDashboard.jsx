
import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import {
    LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/admin/analytics', config);
                setStats(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching admin data', err);
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [user]);

    if (loading) return <div className="container" style={{ paddingTop: '6rem', color: 'white' }}>Loading Admin Panel...</div>;
    if (!stats) return <div className="container" style={{ paddingTop: '6rem', color: 'white' }}>Error loading data.</div>;

    const { systemHealth, userActivity, applicationTracking, jobAnalytics, companyActivity, monthlyActivity } = stats;

    // Data for charts
    const appStatusData = [
        { name: 'Pending', value: applicationTracking.status.pending, color: '#fbbf24' },
        { name: 'Shortlisted', value: applicationTracking.status.shortlisted, color: '#60a5fa' },
        { name: 'Rejected', value: applicationTracking.status.rejected, color: '#ef4444' },
        { name: 'Hired', value: applicationTracking.status.hired, color: '#22c55e' },
    ];

    return (
        <div className="container admin-dashboard">
            <div className="admin-header glass">
                <h1>Admin Control Center</h1>
                <p>System-wide monitoring and management</p>

                <div className="quick-actions">
                    <Link to="/admin/users" className="quick-btn">Manage Users</Link>
                    <Link to="/admin/jobs" className="quick-btn">Manage Jobs</Link>
                    <Link to="/admin/companies" className="quick-btn">Companies</Link>
                </div>
            </div>

            {/* 6. System Health & Summary Cards */}
            <h2 className="section-title">System Health</h2>
            <div className="stats-grid">
                <div className="stat-card glass">
                    <div className="icon">👤</div>
                    <h3>Total Users</h3>
                    <p className="stat-number">{systemHealth.totalUsers}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">🟢</div>
                    <h3>Active Now</h3>
                    <p className="stat-number">{systemHealth.activeUsers}</p>
                    <span className="stat-label">Verified Accounts</span>
                </div>
                <div className="stat-card glass">
                    <div className="icon">💼</div>
                    <h3>Total Jobs</h3>
                    <p className="stat-number">{systemHealth.totalJobs}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">📄</div>
                    <h3>Applications</h3>
                    <p className="stat-number">{systemHealth.totalApplications}</p>
                </div>
                <div className="stat-card glass">
                    <div className="icon">🏢</div>
                    <h3>Companies</h3>
                    <p className="stat-number">{systemHealth.totalCompanies}</p>
                </div>
            </div>

            <div className="dashboard-grid">
                {/* 1. User Activity Module */}
                <div className="dashboard-module glass">
                    <h3>1️⃣ User Activity</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>New Today:</span>
                            <strong>{userActivity.newToday}</strong>
                        </div>
                        <div className="info-row">
                            <span>New This Month:</span>
                            <strong>{userActivity.newThisMonth}</strong>
                        </div>
                        <div className="role-breakdown">
                            <div className="role-item">
                                <span className="label">Seekers</span>
                                <span className="value">{userActivity.breakdown.seekerCount}</span>
                            </div>
                            <div className="role-item">
                                <span className="label">Recruiters</span>
                                <span className="value">{userActivity.breakdown.recruiterCount}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 2. Job Application Tracking Module */}
                <div className="dashboard-module glass">
                    <h3>2️⃣ Application Tracking</h3>
                    <div className="chart-container" style={{ height: '200px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={appStatusData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                <YAxis stroke="#64748b" />
                                <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '1rem', color: '#1e293b' }} />
                                <Bar dataKey="value" fill="#8884d8">
                                    {appStatusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 3. Job Posting Analytics Module */}
                <div className="dashboard-module glass">
                    <h3>3️⃣ Job Analytics</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>Active Jobs:</span>
                            <strong className="text-green">{jobAnalytics.active}</strong>
                        </div>
                        <div className="info-row">
                            <span>Expired/Closed:</span>
                            <strong className="text-red">{jobAnalytics.expired}</strong>
                        </div>
                        <div className="info-row">
                            <span>Posted Today:</span>
                            <strong>{jobAnalytics.newToday}</strong>
                        </div>
                        <h4>Top Categories</h4>
                        <ul className="top-list">
                            {jobAnalytics.topCategories.map((cat, i) => (
                                <li key={i}>{cat._id} <span className="count">({cat.count})</span></li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* 4. Company Activity Module */}
                <div className="dashboard-module glass">
                    <h3>4️⃣ Company Activity</h3>
                    <div className="module-content">
                        <div className="info-row">
                            <span>Registered Companies:</span>
                            <strong>{companyActivity.totalCompanies}</strong>
                        </div>
                        <h4>Top Recruiters</h4>
                        <ul className="top-list">
                            {companyActivity.topRecruiters.map((rec, i) => (
                                <li key={i}>{rec.name} <span className="count">({rec.jobCount} jobs)</span></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* 5. Reports & Analytics Module */}
            <div className="reports-section glass">
                <div className="section-header">
                    <h3>5️⃣ Reports & Analytics 📊</h3>
                    <button className="btn btn-sm btn-outline" onClick={() => window.print()}>Export PDF</button>
                </div>

                <div className="charts-row">
                    <div className="chart-box">
                        <h4>Growth Trends</h4>
                        <div style={{ height: '300px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={monthlyActivity}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                    <XAxis dataKey="month" stroke="#64748b" />
                                    <YAxis stroke="#64748b" />
                                    <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '1rem', color: '#1e293b' }} />
                                    <Legend />
                                    <Line type="monotone" dataKey="users" stroke="#38bdf8" activeDot={{ r: 8 }} name="New Users" />
                                    <Line type="monotone" dataKey="jobs" stroke="#818cf8" name="New Jobs" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        .admin-dashboard { padding-top: 2rem; padding-bottom: 5rem; }
        .admin-header { 
            padding: 3.5rem; margin-bottom: 4rem; 
            border-radius: 2.5rem; 
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .admin-header h1 { margin: 0; font-size: 2.5rem; color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .admin-header p { color: #64748b; font-size: 1.1rem; margin-top: 0.5rem; }
        
        .quick-actions { display: flex; gap: 1.25rem; }
        .quick-btn { 
            padding: 0.8rem 1.5rem; 
            background: rgba(16, 185, 129, 0.1); 
            border: 1.5px solid rgba(16, 185, 129, 0.2);
            border-radius: 99px; color: var(--emerald); text-decoration: none; font-weight: 800; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; 
        }
        .quick-btn:hover { background: var(--emerald); color: white; transform: translateY(-2px); box-shadow: 0 10px 20px -5px rgba(16, 185, 129, 0.4); }

        .section-title { margin-bottom: 2rem; color: var(--slate-900); font-size: 1.8rem; font-weight: 800; border-left: 6px solid var(--emerald); padding-left: 1.5rem; letter-spacing: -0.5px; }

        .stats-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); 
            gap: 2rem; margin-bottom: 4rem; 
        }
        .stat-card { 
            padding: 2.5rem; text-align: center; border-radius: 2.5rem; transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .stat-card:hover { transform: translateY(-5px); border-color: rgba(168, 85, 247, 0.3); background: white !important; box-shadow: 0 30px 60px -15px rgba(15, 23, 42, 0.1); }
        .stat-card .icon { font-size: 2.5rem; margin-bottom: 1rem; }
        .stat-number { font-size: 3rem; font-weight: 900; color: var(--emerald); margin: 0.5rem 0; }
        .stat-label { font-size: 0.9rem; color: #64748b; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }

        .dashboard-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(450px, 1fr)); 
            gap: 2.5rem; margin-bottom: 4rem; 
        }
        .dashboard-module { 
            padding: 2.5rem; border-radius: 2.5rem; min-height: 350px; transition: all 0.3s ease;
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0,0,0,0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .dashboard-module h3 { margin-bottom: 2rem; color: var(--slate-900); font-size: 1.4rem; font-weight: 800; border-bottom: 2px solid rgba(0,0,0,0.05); padding-bottom: 1rem; }
        
        .info-row { display: flex; justify-content: space-between; padding: 1rem 0; border-bottom: 1px solid rgba(0,0,0,0.05); color: #64748b; font-weight: 500; }
        .info-row strong { color: var(--slate-900); font-weight: 800; }
        
        .role-breakdown { display: flex; gap: 1.5rem; margin-top: 1.5rem; }
        .role-item { flex: 1; background: rgba(255, 255, 255, 0.4); padding: 1.5rem; border-radius: 1.5rem; text-align: center; border: 1px solid rgba(0,0,0,0.03); }
        .role-item .label { display: block; font-size: 0.85rem; color: #64748b; font-weight: 700; text-transform: uppercase; margin-bottom: 0.5rem; }
        .role-item .value { font-size: 1.8rem; font-weight: 900; color: var(--amethyst); }

        .text-green { color: var(--emerald) !important; font-weight: 800; }
        .text-red { color: #ef4444 !important; font-weight: 800; }

        .top-list { list-style: none; padding: 0; margin-top: 1.5rem; }
        .top-list li { padding: 0.8rem 0; color: #64748b; display: flex; justify-content: space-between; border-bottom: 1px solid rgba(0,0,0,0.03); font-weight: 500; }
        .top-list .count { color: var(--amethyst); font-weight: 800; }

        .reports-section { padding: 3rem; margin-bottom: 4rem; border-radius: 3rem; background: rgba(255, 255, 255, 0.6) !important; border: 1px solid rgba(0,0,0,0.05); }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; }
        .section-header h3 { font-size: 1.8rem; font-weight: 800; color: var(--slate-900); }
        
        .btn-outline { 
            padding: 0.8rem 1.5rem; 
            background: rgba(0,0,0,0.02); 
            border: 1.5px solid rgba(0, 0, 0, 0.1);
            border-radius: 99px; color: #64748b; font-weight: 800; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px; transition: all 0.3s; 
        }
        .btn-outline:hover { border-color: var(--amethyst); color: var(--amethyst); background: rgba(168, 85, 247, 0.05); }
        
        .chart-box h4 { color: #64748b; margin-bottom: 2rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; text-align: center; font-size: 0.9rem; }
      `}</style>
        </div>
    );
};
export default AdminDashboard;
