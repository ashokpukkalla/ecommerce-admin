import { Mail, Crown, Star, User } from 'lucide-react';
import { customers } from '../data/mockData';
import './Customers.css';

const statusConfig = {
  VIP: { icon: Crown, color: '#f59e0b', bg: '#fef3c7' },
  Regular: { icon: Star, color: '#3b82f6', bg: '#dbeafe' },
  New: { icon: User, color: '#10b981', bg: '#ecfdf5' },
};

function Customers() {
  return (
    <div className="customers-page">
      <div className="page-header">
        <div>
          <h2>Customers</h2>
          <p>Manage your customer relationships</p>
        </div>
      </div>

      <div className="customers-grid">
        {customers.map(customer => {
          const config = statusConfig[customer.status];
          const Icon = config.icon;
          return (
            <div className="customer-card" key={customer.id}>
              <div className="customer-card-top">
                <div className="customer-avatar">
                  {customer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="customer-badge" style={{ background: config.bg, color: config.color }}>
                  <Icon size={12} />
                  {customer.status}
                </span>
              </div>
              <h4 className="customer-card-name">{customer.name}</h4>
              <p className="customer-card-email">
                <Mail size={13} />
                {customer.email}
              </p>
              <div className="customer-stats">
                <div className="customer-stat">
                  <span className="cs-value">{customer.orders}</span>
                  <span className="cs-label">Orders</span>
                </div>
                <div className="customer-stat">
                  <span className="cs-value">${customer.spent.toLocaleString()}</span>
                  <span className="cs-label">Spent</span>
                </div>
                <div className="customer-stat">
                  <span className="cs-value">{customer.joined}</span>
                  <span className="cs-label">Joined</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Customers;
