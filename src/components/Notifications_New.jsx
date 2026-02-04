import React, { useState, useEffect } from 'react';
import './Notifications.css';

const Notifications = ({ contracts }) => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const generateAlerts = () => {
      const newAlerts = [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      contracts.forEach(contract => {
        // Expected Delivery Date - Alert if within 1 day
        if (contract.expected_delivery_date) {
          const deliveryDate = new Date(contract.expected_delivery_date);
          const daysUntil = Math.ceil((deliveryDate - today) / (24 * 60 * 60 * 1000));
          
          if (daysUntil <= 1 && daysUntil > 0) {
            newAlerts.push({
              id: `${contract.id}-delivery`,
              type: 'delivery',
              title: '🚚 Delivery Due TODAY',
              supplier: contract.supplier_name || contract.supplierName,
              date: deliveryDate.toLocaleDateString(),
              daysLeft: daysUntil,
              value: contract.contract_value,
              priority: 'high',
              message: `Contract delivery from ${contract.supplier_name || contract.supplierName} is due today!`
            });
          }
        }

        // Advance Payment Guarantee Date - Alert if within 3 days
        if (contract.commencement_date) {
          const guaranteeDate = new Date(contract.commencement_date);
          const daysUntil = Math.ceil((guaranteeDate - today) / (24 * 60 * 60 * 1000));
          
          if (daysUntil <= 3 && daysUntil > 0) {
            newAlerts.push({
              id: `${contract.id}-guarantee`,
              type: 'guarantee',
              title: '🏦 Payment Guarantee Expiring Soon',
              supplier: contract.supplier_name || contract.supplierName,
              bank: contract.bank_name || contract.advancePaymentBank,
              date: guaranteeDate.toLocaleDateString(),
              daysLeft: daysUntil,
              value: contract.advance_payment_value,
              priority: 'medium',
              message: `Advance payment guarantee expires in ${daysUntil} day(s)`
            });
          }
        }

        // Contract Expiry Date (Expected Delivery) - Alert if within 1 week
        if (contract.expected_delivery_date) {
          const expiryDate = new Date(contract.expected_delivery_date);
          const daysUntil = Math.ceil((expiryDate - today) / (24 * 60 * 60 * 1000));
          
          if (daysUntil <= 7 && daysUntil > 1) {
            newAlerts.push({
              id: `${contract.id}-expiry`,
              type: 'expiry',
              title: '⏰ Contract Expiring Soon',
              supplier: contract.supplier_name || contract.supplierName,
              date: expiryDate.toLocaleDateString(),
              daysLeft: daysUntil,
              value: contract.contract_value,
              priority: 'medium',
              message: `Contract with ${contract.supplier_name || contract.supplierName} expires in ${daysUntil} day(s)`
            });
          }
        }
      });

      setAlerts(newAlerts);
    };

    if (contracts.length > 0) {
      generateAlerts();
    }
  }, [contracts]);

  const dismissAlert = (id) => {
    setAlerts(prev => prev.filter(alert => alert.id !== id));
  };

  const getPriorityClass = (priority) => {
    return `alert-${priority}`;
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'delivery':
        return '🚚';
      case 'guarantee':
        return '🏦';
      case 'expiry':
        return '⏰';
      default:
        return '📢';
    }
  };

  if (alerts.length === 0) {
    return null;
  }

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h3>⚠️ Active Alerts ({alerts.length})</h3>
      </div>
      <div className="alerts-list">
        {alerts.map(alert => (
          <div key={alert.id} className={`notification-item ${getPriorityClass(alert.priority)}`}>
            <div className="alert-icon">{getTypeIcon(alert.type)}</div>
            <div className="alert-content">
              <h4>{alert.title}</h4>
              <p className="alert-message">{alert.message}</p>
              <div className="alert-details">
                <span className="detail-item">
                  <strong>Supplier:</strong> {alert.supplier}
                </span>
                {alert.bank && (
                  <span className="detail-item">
                    <strong>Bank:</strong> {alert.bank}
                  </span>
                )}
                <span className="detail-item">
                  <strong>Value:</strong> ${parseFloat(alert.value).toLocaleString()}
                </span>
                <span className="detail-item date">
                  {alert.date}
                </span>
              </div>
            </div>
            <button
              className="dismiss-btn"
              onClick={() => dismissAlert(alert.id)}
              title="Dismiss alert"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notifications;
