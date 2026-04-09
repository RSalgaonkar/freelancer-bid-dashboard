import Sidebar from '../components/Sidebar'
import { useAppContext } from '../context/AppContext'

function Notifications() {
  const {
    notifications,
    unreadCount,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppContext()

  return (
    <div className="d-flex dashboard-layout">
      <Sidebar />

      <div className="flex-grow-1 min-vh-100 p-4 bg-light">
        <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
          <div className="mb-3 mb-md-0">
            <h2 className="mb-1">Notifications</h2>
            <p className="text-muted mb-0">
              You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          </div>

          <button
            className="btn btn-outline-primary"
            onClick={markAllNotificationsRead}
          >
            Mark all as read
          </button>
        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            {notifications.length > 0 ? (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className={`notification-item d-flex justify-content-between align-items-start ${
                    !item.read ? 'notification-unread' : ''
                  }`}
                >
                  <div className="pr-3">
                    <div className="d-flex align-items-center mb-1">
                      <span className={`notification-dot bg-${item.type}`}></span>
                      <h6 className="mb-0">{item.title}</h6>
                    </div>
                    <p className="text-muted mb-1">{item.message}</p>
                    <small className="text-muted">{item.time}</small>
                  </div>

                  {!item.read && (
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => markNotificationRead(item.id)}
                    >
                      Mark read
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-muted">No notifications available</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Notifications