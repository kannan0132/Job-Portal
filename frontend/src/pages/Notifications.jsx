import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const Notifications = () => {
    const { user } = useContext(AuthContext);
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get('http://localhost:5000/api/notifications', config);
                setNotifications(data);
            } catch (err) {
                console.error('Error fetching notifications');
            }
        };
        if (user) fetchNotifications();
    }, [user]);

    const handleRead = async (id) => {
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.put(`http://localhost:5000/api/notifications/${id}`, {}, config);
            setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (err) {
            console.error('Error marking as read');
        }
    };

    return (
        <div className="container notifications-page">
            <div className="page-header glass">
                <h1>Notifications</h1>
                <p>Stay updated with your latest activities</p>
            </div>

            <div className="notifications-list">
                {notifications.length > 0 ? (
                    notifications.map(n => (
                        <div key={n._id} className={`notification-item glass ${n.isRead ? 'read' : 'unread'}`}>
                            <div className="notification-content">
                                <p className="message">{n.message}</p>
                                <span className="time">{new Date(n.createdAt).toLocaleString()}</span>
                            </div>
                            <div className="notification-actions">
                                {n.link && <Link to={n.link} className="btn-link">View</Link>}
                                {!n.isRead && <button onClick={() => handleRead(n._id)} className="btn-read">Mark as Read</button>}
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No notifications.</p>
                )}
            </div>

            <style>{`
        .notifications-page { padding-top: 2rem; padding-bottom: 4rem; color: var(--slate-800); }
        .page-header { 
            padding: 3rem; margin-bottom: 3rem; border-radius: 2rem; 
            background: rgba(255, 255, 255, 0.5) !important;
            border: 1px solid rgba(0, 0, 0, 0.05);
            box-shadow: 0 40px 100px -20px rgba(15, 23, 42, 0.05);
        }
        .page-header h1 { color: var(--slate-900); font-weight: 800; letter-spacing: -1px; }
        .page-header p { color: #64748b; font-size: 1.1rem; }

        .notifications-list { max-width: 800px; margin: 0 auto; }
        .notification-item { 
          padding: 2rem; 
          margin-bottom: 1.5rem; 
          display: flex; 
          justify-content: space-between; 
          align-items: center; 
          border-left: 6px solid var(--emerald); 
          border-radius: 1.5rem;
          background: rgba(255, 255, 255, 0.7) !important;
          border: 1px solid rgba(0, 0, 0, 0.05);
          box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.05);
          transition: all 0.3s ease;
        }
        .notification-item.read { opacity: 0.6; border-left-color: #cbd5e1; box-shadow: none; }
        .notification-item:hover { transform: translateX(5px); border-color: var(--emerald); background: white !important; box-shadow: 0 20px 40px -10px rgba(15, 23, 42, 0.1); }
        
        .message { font-weight: 600; margin-bottom: 0.5rem; color: var(--slate-900); font-size: 1.1rem; line-height: 1.4; }
        .time { font-size: 0.85rem; color: #64748b; font-weight: 500; }
        
        .notification-actions { display: flex; gap: 1.5rem; align-items: center; }
        .btn-link { font-weight: 800; color: var(--emerald); text-decoration: none; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.5px; }
        .btn-link:hover { color: var(--amethyst); }
        .btn-read { background: none; border: none; color: #64748b; cursor: pointer; font-weight: 700; font-size: 0.9rem; transition: all 0.3s; }
        .btn-read:hover { color: var(--emerald); }
      `}</style>
        </div>
    );
};

export default Notifications;
