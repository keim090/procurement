import React, { useState, useEffect } from 'react';
import './Notifications.css';

const Notifications = ({ contracts }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const upcomingDeliveries = contracts.filter(contract => {
      const deliveryDate = new Date(contract.expectedDeliveryDate);
      const today = new Date();
      const weeksInMs = 7 * 24 * 60 * 60 * 1000;
      const daysUntilDelivery = (deliveryDate - today) / (24 * 60 * 60 * 1000);

      return daysUntilDelivery > 0 && daysUntilDelivery <= 7;
    });

    setNotifications(upcomingDeliveries);
  }, [contracts]);

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="notifications-container">
      <h3>📢 Delivery Alerts</h3>
      {notifications.map(notification => {
        const deliveryDate = new Date(notification.expectedDeliveryDate);
        const today = new Date();
        const daysLeft = Math.ceil((deliveryDate - today) / (24 * 60 * 60 * 1000));

        return (
          <div key={notification.id} className="notification-item alert-warning">
            <div className="notification-content">
              <strong>{notification.supplierName}</strong> - Expected delivery in <strong>{daysLeft} day(s)</strong>
              <br />
              <small>Delivery Date: {new Date(notification.expectedDeliveryDate).toLocaleDateString()}</small>
              <br />
              <small>Contract Value: ${notification.contractValue}</small>
            </div>
            <button 
              className="dismiss-btn"
              onClick={() => dismissNotification(notification.id)}
            >
              ✕
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Notifications;
