import { DollarSign, ShoppingCart, Package, Users, TrendingUp, TrendingDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { salesData, orders } from '../data/mockData';
import './Dashboard.css';

const stats = [
  { title: 'Total Revenue', value: '$304,200', change: '+22.4%', positive: true, icon: DollarSign, color: '#3b82f6' },
  { title: 'Total Orders', value: '3,456', change: '+12.8%', positive: true, icon: ShoppingCart, color: '#10b981' },
  { title: 'Products', value: '248', change: '+4.2%', positive: true, icon: Package, color: '#8b5cf6' },
  { title: 'Customers', value: '1,893', change: '-1.4%', positive: false, icon: Users, color: '#f59e0b' },
];

function Dashboard() {
  return (
    <div className="dashboard">
      <div className="page-header">
        <h2>Dashboard</h2>
        <p>Welcome back! Here's your store overview.</p>
      </div>

      <div className="stats-grid">
        {stats.map(stat => (
          <div className="stat-card" key={stat.title}>
            <div className="stat-top">
              <div className="stat-icon" style={{ background: `${stat.color}15`, color: stat.color }}>
                <stat.icon size={20} />
              </div>
              <div className={`stat-change ${stat.positive ? 'up' : 'down'}`}>
                {stat.positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                {stat.change}
              </div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.title}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h3>Sales Overview</h3>
            <span className="card-badge">This Year</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={v => `$${v/1000}k`} />
              <Tooltip formatter={(v) => [`$${v.toLocaleString()}`, 'Sales']} />
              <Area type="monotone" dataKey="sales" stroke="#3b82f6" strokeWidth={2.5} fill="url(#salesGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card recent-orders">
          <div className="card-header">
            <h3>Recent Orders</h3>
            <span className="card-badge">{orders.length} orders</span>
          </div>
          <div className="mini-table">
            {orders.slice(0, 5).map(order => (
              <div className="mini-row" key={order.id}>
                <div className="mini-left">
                  <span className="mini-id">{order.id}</span>
                  <span className="mini-customer">{order.customer}</span>
                </div>
                <div className="mini-right">
                  <span className="mini-total">${order.total.toFixed(2)}</span>
                  <span className={`mini-status ${order.status.toLowerCase()}`}>{order.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
