import { Package, Truck, CheckCircle, XCircle } from 'lucide-react';
import { orders } from '../data/mockData';
import './Orders.css';

const statusIcons = {
  Processing: Package,
  Shipped: Truck,
  Delivered: CheckCircle,
  Cancelled: XCircle,
};

function Orders() {
  const orderCounts = {
    all: orders.length,
    processing: orders.filter(o => o.status === 'Processing').length,
    shipped: orders.filter(o => o.status === 'Shipped').length,
    delivered: orders.filter(o => o.status === 'Delivered').length,
  };

  return (
    <div className="orders-page">
      <div className="page-header">
        <div>
          <h2>Orders</h2>
          <p>Track and manage customer orders</p>
        </div>
      </div>

      <div className="order-summary">
        <div className="order-stat">
          <div className="order-stat-icon blue"><Package size={18} /></div>
          <div>
            <div className="order-stat-value">{orderCounts.all}</div>
            <div className="order-stat-label">Total Orders</div>
          </div>
        </div>
        <div className="order-stat">
          <div className="order-stat-icon yellow"><Package size={18} /></div>
          <div>
            <div className="order-stat-value">{orderCounts.processing}</div>
            <div className="order-stat-label">Processing</div>
          </div>
        </div>
        <div className="order-stat">
          <div className="order-stat-icon purple"><Truck size={18} /></div>
          <div>
            <div className="order-stat-value">{orderCounts.shipped}</div>
            <div className="order-stat-label">Shipped</div>
          </div>
        </div>
        <div className="order-stat">
          <div className="order-stat-icon green"><CheckCircle size={18} /></div>
          <div>
            <div className="order-stat-value">{orderCounts.delivered}</div>
            <div className="order-stat-label">Delivered</div>
          </div>
        </div>
      </div>

      <div className="card orders-table">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => {
              const Icon = statusIcons[order.status] || Package;
              return (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>
                    <div className="customer-cell">
                      <span className="customer-name">{order.customer}</span>
                      <span className="customer-email">{order.email}</span>
                    </div>
                  </td>
                  <td className="items-count">{order.items} items</td>
                  <td className="order-total">${order.total.toFixed(2)}</td>
                  <td className="payment">{order.payment}</td>
                  <td>
                    <span className={`order-status ${order.status.toLowerCase()}`}>
                      <Icon size={13} />
                      {order.status}
                    </span>
                  </td>
                  <td className="order-date">{order.date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;
