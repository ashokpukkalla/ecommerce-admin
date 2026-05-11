import { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { products } from '../data/mockData';
import './Products.css';

function Products() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filtered = filter === 'All' ? products : products.filter(p => p.category === filter);

  return (
    <div className="products-page">
      <div className="page-header">
        <div>
          <h2>Products</h2>
          <p>Manage your product inventory</p>
        </div>
        <button className="btn-primary">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      <div className="products-toolbar">
        <div className="filter-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="product-search">
          <Search size={16} />
          <input type="text" placeholder="Search products..." />
        </div>
      </div>

      <div className="products-table card">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Sales</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(product => (
              <tr key={product.id}>
                <td>
                  <div className="product-cell">
                    <span className="product-emoji">{product.image}</span>
                    <span className="product-name">{product.name}</span>
                  </div>
                </td>
                <td><span className="category-tag">{product.category}</span></td>
                <td className="price">${product.price.toFixed(2)}</td>
                <td>
                  <span className={`stock ${product.stock === 0 ? 'out' : product.stock < 20 ? 'low' : ''}`}>
                    {product.stock}
                  </span>
                </td>
                <td className="sales">{product.sales.toLocaleString()}</td>
                <td>
                  <span className={`status-pill ${product.status.toLowerCase().replace(/\s/g, '-')}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <button className="action-btn edit"><Edit2 size={14} /></button>
                    <button className="action-btn delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
