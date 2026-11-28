
import { useState } from "react";
import {
  Bell,
  BookOpen,
  ClipboardList,
  MessageCircle,
  CheckCircle,
  Trash2,
  CheckCheck,
} from "lucide-react";
import "./Notifications.css";

const initialNotifications = [
  {
    id: 1,
    type: "assignment",
    title: "Assignment Deadline Reminder",
    message: "Your React.js assignment is due tomorrow.",
    time: "10 minutes ago",
    read: false,
  },
  {
    id: 2,
    type: "course",
    title: "New Course Lesson",
    message: "A new lesson has been added to Python Programming.",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "discussion",
    title: "New Discussion Reply",
    message: "Priya replied to your discussion.",
    time: "3 hours ago",
    read: true,
  },
  {
    id: 4,
    type: "quiz",
    title: "Quiz Completed",
    message: "Your JavaScript quiz result is now available.",
    time: "Yesterday",
    read: true,
  },
  {
    id: 5,
    type: "course",
    title: "Course Progress",
    message: "You have completed 75% of your React course.",
    time: "2 days ago",
    read: true,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((n) => {
    if (filter === "Unread") return !n.read;
    if (filter === "Read") return n.read;
    return true;
  });

  const markAsRead = (id) => {
    setNotifications((current) =>
      current.map((n) => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((n) => ({ ...n, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((current) => current.filter((n) => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  const getIcon = (type) => {
    if (type === "assignment") return <ClipboardList />;
    if (type === "course") return <BookOpen />;
    if (type === "discussion") return <MessageCircle />;
    return <CheckCircle />;
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <span className="notifications-label">STAY UPDATED</span>
          <h1>Notifications</h1>
          <p>Keep track of your learning activities and updates.</p>
        </div>
        <div className="notification-count">
          <Bell size={22} />
          <span>{unreadCount} Unread</span>
        </div>
      </div>

      <div className="notification-summary">
        <div>
          <h2>{notifications.length}</h2>
          <p>Total Notifications</p>
        </div>
        <div>
          <h2>{unreadCount}</h2>
          <p>Unread Notifications</p>
        </div>
        <div>
          <h2>{notifications.length - unreadCount}</h2>
          <p>Read Notifications</p>
        </div>
      </div>

      <div className="notification-toolbar">
        <div className="notification-filters">
          {["All", "Unread", "Read"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="notification-actions">
          <button onClick={markAllAsRead}>
            <CheckCheck size={16} /> Mark all read
          </button>
          <button onClick={clearAll}>
            <Trash2 size={16} /> Clear all
          </button>
        </div>
      </div>

      <div className="notification-list">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`notification-card ${notification.read ? "read" : "unread"}`}
            >
              <div className="notification-icon">
                {getIcon(notification.type)}
              </div>

              <div className="notification-content">
                <div className="notification-title-row">
                  <h3>{notification.title}</h3>
                  {!notification.read && <span className="unread-dot" />}
                </div>
                <p>{notification.message}</p>
                <span className="notification-time">{notification.time}</span>
              </div>

              <div className="notification-card-actions">
                {!notification.read && (
                  <button onClick={() => markAsRead(notification.id)}>
                    Mark read
                  </button>
                )}
                <button
                  className="delete-notification"
                  onClick={() => deleteNotification(notification.id)}
                  aria-label="Delete notification"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="notification-empty">
            <Bell size={38} />
            <h3>No notifications</h3>
            <p>You're all caught up!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;

