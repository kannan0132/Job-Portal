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
        .admin-content-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .tabs { display: flex; gap: 1rem; padding: 1rem; margin-bottom: 2rem; }
        .tabs button { padding: 0.75rem 1.5rem; border: none; background: rgba(255,255,255,0.1); color: white; border-radius: 0.5rem; cursor: pointer; font-weight: 600; }
        .tabs button.active { background: var(--primary); }
        .content-section { padding: 2rem; margin-bottom: 2rem; }
        .add-form { display: flex; gap: 1rem; margin-bottom: 2rem; }
        .add-form input { flex: 1; padding: 0.75rem; border: 1px solid rgba(255,255,255,0.2); border-radius: 0.5rem; background: rgba(30,41,59,0.6); color: white; }
        .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; }
        .item-card { padding: 1rem; display: flex; align-items: center; gap: 0.5rem; position: relative; }
        .item-icon { font-size: 1.5rem; }
        .item-name { flex: 1; font-weight: 600; }
        .item-card small { color: var(--gray); font-size: 0.85rem; }
        .btn-delete-small { position: absolute; top: 0.5rem; right: 0.5rem; background: #fee2e2; color: #991b1b; border: none; border-radius: 50%; width: 24px; height: 24px; cursor: pointer; font-size: 1.2rem; line-height: 1; }
      `}</style>
        </div>
    );
};

export default AdminContentManagement;
