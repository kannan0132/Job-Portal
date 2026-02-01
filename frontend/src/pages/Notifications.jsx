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
        .notifications-page { padding-top: 2rem; }
        .page-header { padding: 2rem; margin-bottom: 2rem; }
        .notification-item { padding: 1.5rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; border-left: 4px solid var(--primary); }
        .notification-item.read { opacity: 0.7; border-left-color: #cbd5e1; }
        .message { font-weight: 500; margin-bottom: 0.25rem; }
        .time { font-size: 0.8rem; color: var(--gray); }
        .notification-actions { display: flex; gap: 1rem; }
        .btn-link { font-weight: 600; color: var(--primary); }
        .btn-read { background: none; border: none; color: var(--success); cursor: pointer; font-weight: 600; }
      `}</style>
        </div>
    );
};

export default Notifications;
