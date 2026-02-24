import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const AdminContentManagement = () => {
    const { user } = useContext(AuthContext);
    const [activeTab, setActiveTab] = useState('categories');
    const [categories, setCategories] = useState([]);
    const [skills, setSkills] = useState([]);
    const [newItem, setNewItem] = useState({ name: '', icon: '📁', category: 'General' });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const [catRes, skillRes] = await Promise.all([
                axios.get('http://localhost:5000/api/content/categories', config),
                axios.get('http://localhost:5000/api/content/skills', config)
            ]);
            setCategories(catRes.data);
            setSkills(skillRes.data);
        } catch (err) {
            console.error('Error fetching content');
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/content/categories', newItem, config);
            setNewItem({ name: '', icon: '📁', category: 'General' });
            fetchData();
            alert('Category added!');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add category');
        }
    };

    const handleAddSkill = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post('http://localhost:5000/api/content/skills', newItem, config);
            setNewItem({ name: '', icon: '📁', category: 'General' });
            fetchData();
            alert('Skill added!');
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to add skill');
        }
    };

    const handleDelete = async (type, id) => {
        if (!window.confirm(`Delete this ${type}?`)) return;
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.delete(`http://localhost:5000/api/content/${type}/${id}`, config);
            fetchData();
            alert(`${type} deleted!`);
        } catch (err) {
            alert('Delete failed');
        }
    };

    return (
        <div className="container admin-content-page">
            <div className="page-header glass">
                <h1>Content Management</h1>
                <p>Manage job categories, skills, and locations</p>
            </div>

            <div className="tabs glass">
                <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>
                    Categories
                </button>
                <button className={activeTab === 'skills' ? 'active' : ''} onClick={() => setActiveTab('skills')}>
                    Skills
                </button>
            </div>

            {activeTab === 'categories' && (
                <div className="content-section glass">
                    <h3>Add New Category</h3>
                    <form onSubmit={handleAddCategory} className="add-form">
                        <input
                            type="text"
                            placeholder="Category Name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Icon (emoji)"
                            value={newItem.icon}
                            onChange={(e) => setNewItem({ ...newItem, icon: e.target.value })}
                        />
                        <button type="submit" className="btn btn-primary">Add Category</button>
                    </form>

                    <h3>Existing Categories ({categories.length})</h3>
                    <div className="items-grid">
                        {categories.map(cat => (
                            <div key={cat._id} className="item-card glass">
                                <span className="item-icon">{cat.icon}</span>
                                <span className="item-name">{cat.name}</span>
                                <button onClick={() => handleDelete('categories', cat._id)} className="btn-delete-small">×</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'skills' && (
                <div className="content-section glass">
                    <h3>Add New Skill</h3>
                    <form onSubmit={handleAddSkill} className="add-form">
                        <input
                            type="text"
                            placeholder="Skill Name"
                            value={newItem.name}
                            onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Category"
                            value={newItem.category}
                            onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                        />
                        <button type="submit" className="btn btn-primary">Add Skill</button>
                    </form>

                    <h3>Existing Skills ({skills.length})</h3>
                    <div className="items-grid">
                        {skills.map(skill => (
                            <div key={skill._id} className="item-card glass">
                                <span className="item-name">{skill.name}</span>
                                <small>{skill.category}</small>
                                <button onClick={() => handleDelete('skills', skill._id)} className="btn-delete-small">×</button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <style>{`
        .admin-content-page { padding-top: 2rem; padding-bottom: 4rem; }
        .page-header { 
            padding: 3.5rem; margin-bottom: 4rem; border-radius: 2.5rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .tabs { display: flex; gap: 1.5rem; padding: 1rem; margin-bottom: 3rem; background: rgba(255, 255, 255, 0.7) !important; border-radius: 99px; max-width: fit-content; border: 1px solid rgba(0, 0, 0, 0.05); box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.05); }
        .tabs button { padding: 1rem 2.5rem; border: none; background: transparent; color: #64748b; border-radius: 99px; cursor: pointer; font-weight: 800; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 1px; transition: all 0.3s; }
        .tabs button.active { background: var(--emerald); color: white; box-shadow: 0 10px 20px -10px rgba(16, 185, 129, 0.5); }
        .tabs button:not(.active):hover { color: var(--emerald); background: rgba(16, 185, 129, 0.05); }

        .content-section { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 3rem; 
            background: rgba(255, 255, 255, 0.7) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.05);
        }
        .content-section h3 { margin-bottom: 2rem; color: var(--slate-900); font-weight: 800; font-size: 1.6rem; letter-spacing: -0.5px; }

        .add-form { display: flex; gap: 1.5rem; margin-bottom: 4rem; align-items: flex-end; }
        .add-form input { flex: 1; padding: 1.2rem; border: 1px solid rgba(0, 0, 0, 0.05); border-radius: 1.2rem; background: rgba(255, 255, 255, 0.8); color: var(--slate-800); transition: all 0.3s; font-size: 1rem; }
        .add-form input:focus { outline: none; border-color: var(--emerald); background: white; box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.08); }
        .add-form .btn { padding: 1.2rem 2.5rem; border-radius: 1.2rem; }

        .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.5rem; }
        .item-card { 
            padding: 1.75rem; display: flex; align-items: center; gap: 1rem; position: relative; border-radius: 1.5rem; transition: all 0.3s ease; 
            background: rgba(255, 255, 255, 0.8) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 10px 20px -5px rgba(15, 23, 42, 0.05);
        }
        .item-card:hover { transform: translateY(-5px); border-color: var(--emerald); background: white !important; box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.1); }
        
        .item-icon { font-size: 1.8rem; }
        .item-name { flex: 1; font-weight: 700; color: var(--slate-900); font-size: 1.1rem; }
        .item-card small { color: #64748b; font-size: 0.9rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        
        .btn-delete-small { 
            position: absolute; top: -10px; right: -10px; 
            background: #ef4444; color: white; 
            border: 3px solid white; border-radius: 50%; 
            width: 32px; height: 32px; 
            cursor: pointer; font-size: 1.2rem; 
            line-height: 1; opacity: 0; 
            transition: all 0.3s; font-weight: 900;
            display: flex; align-items: center; justify-content: center;
            box-shadow: 0 5px 10px rgba(239, 68, 68, 0.2);
        }
        .item-card:hover .btn-delete-small { opacity: 1; transform: scale(1); }
        .btn-delete-small:hover { background: #dc2626; transform: scale(1.1) !important; }
      `}</style>
        </div>
    );
};

export default AdminContentManagement;
