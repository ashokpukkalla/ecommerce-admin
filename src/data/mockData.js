export const products = [
  { id: 1, name: 'Wireless Headphones Pro', category: 'Electronics', price: 89.99, stock: 143, status: 'Active', image: '🎧', sales: 892 },
  { id: 2, name: 'Organic Cotton T-Shirt', category: 'Clothing', price: 34.99, stock: 0, status: 'Out of Stock', image: '👕', sales: 1243 },
  { id: 3, name: 'Smart Watch Ultra', category: 'Electronics', price: 299.99, stock: 56, status: 'Active', image: '⌚', sales: 534 },
  { id: 4, name: 'Premium Yoga Mat', category: 'Fitness', price: 49.99, stock: 234, status: 'Active', image: '🧘', sales: 678 },
  { id: 5, name: 'Stainless Steel Water Bottle', category: 'Lifestyle', price: 24.99, stock: 891, status: 'Active', image: '🍶', sales: 2156 },
  { id: 6, name: 'Bluetooth Speaker Mini', category: 'Electronics', price: 59.99, stock: 12, status: 'Low Stock', image: '🔊', sales: 445 },
  { id: 7, name: 'Running Shoes Air', category: 'Fitness', price: 129.99, stock: 67, status: 'Active', image: '👟', sales: 723 },
  { id: 8, name: 'Leather Wallet Classic', category: 'Accessories', price: 44.99, stock: 189, status: 'Active', image: '👛', sales: 367 },
  { id: 9, name: 'Ceramic Coffee Mug Set', category: 'Lifestyle', price: 29.99, stock: 0, status: 'Out of Stock', image: '☕', sales: 1567 },
  { id: 10, name: 'Noise Cancelling Earbuds', category: 'Electronics', price: 149.99, stock: 34, status: 'Low Stock', image: '🎵', sales: 891 },
];

export const orders = [
  { id: 'ORD-2401', customer: 'Emma Thompson', email: 'emma@email.com', items: 3, total: 234.97, status: 'Delivered', date: '2026-05-11', payment: 'Credit Card' },
  { id: 'ORD-2400', customer: 'Liam Rodriguez', email: 'liam@email.com', items: 1, total: 299.99, status: 'Shipped', date: '2026-05-11', payment: 'PayPal' },
  { id: 'ORD-2399', customer: 'Sophia Patel', email: 'sophia@email.com', items: 2, total: 79.98, status: 'Processing', date: '2026-05-10', payment: 'Credit Card' },
  { id: 'ORD-2398', customer: 'Noah Kim', email: 'noah@email.com', items: 4, total: 189.96, status: 'Delivered', date: '2026-05-10', payment: 'Debit Card' },
  { id: 'ORD-2397', customer: 'Ava Williams', email: 'ava@email.com', items: 1, total: 129.99, status: 'Shipped', date: '2026-05-09', payment: 'PayPal' },
  { id: 'ORD-2396', customer: 'Mason Chen', email: 'mason@email.com', items: 2, total: 154.98, status: 'Cancelled', date: '2026-05-09', payment: 'Credit Card' },
  { id: 'ORD-2395', customer: 'Isabella Garcia', email: 'isabella@email.com', items: 5, total: 412.95, status: 'Delivered', date: '2026-05-08', payment: 'Credit Card' },
  { id: 'ORD-2394', customer: 'James Wilson', email: 'james@email.com', items: 1, total: 49.99, status: 'Processing', date: '2026-05-08', payment: 'Apple Pay' },
  { id: 'ORD-2393', customer: 'Mia Johnson', email: 'mia@email.com', items: 3, total: 164.97, status: 'Delivered', date: '2026-05-07', payment: 'Credit Card' },
  { id: 'ORD-2392', customer: 'Ethan Brown', email: 'ethan@email.com', items: 2, total: 89.98, status: 'Shipped', date: '2026-05-07', payment: 'PayPal' },
];

export const customers = [
  { id: 1, name: 'Emma Thompson', email: 'emma@email.com', orders: 12, spent: 2340.50, joined: '2025-08-15', status: 'VIP' },
  { id: 2, name: 'Liam Rodriguez', email: 'liam@email.com', orders: 8, spent: 1560.00, joined: '2025-10-03', status: 'Regular' },
  { id: 3, name: 'Sophia Patel', email: 'sophia@email.com', orders: 23, spent: 4210.75, joined: '2025-03-21', status: 'VIP' },
  { id: 4, name: 'Noah Kim', email: 'noah@email.com', orders: 5, spent: 670.45, joined: '2026-01-12', status: 'New' },
  { id: 5, name: 'Ava Williams', email: 'ava@email.com', orders: 15, spent: 2890.30, joined: '2025-06-08', status: 'VIP' },
  { id: 6, name: 'Mason Chen', email: 'mason@email.com', orders: 3, spent: 345.90, joined: '2026-03-05', status: 'New' },
  { id: 7, name: 'Isabella Garcia', email: 'isabella@email.com', orders: 19, spent: 3780.60, joined: '2025-04-17', status: 'VIP' },
  { id: 8, name: 'James Wilson', email: 'james@email.com', orders: 7, spent: 980.25, joined: '2025-11-28', status: 'Regular' },
];

export const salesData = [
  { month: 'Jan', sales: 12400, orders: 186 },
  { month: 'Feb', sales: 15800, orders: 215 },
  { month: 'Mar', sales: 14200, orders: 198 },
  { month: 'Apr', sales: 19600, orders: 267 },
  { month: 'May', sales: 23100, orders: 312 },
  { month: 'Jun', sales: 21400, orders: 289 },
  { month: 'Jul', sales: 26800, orders: 345 },
  { month: 'Aug', sales: 29500, orders: 378 },
  { month: 'Sep', sales: 27900, orders: 356 },
  { month: 'Oct', sales: 32100, orders: 412 },
  { month: 'Nov', sales: 38400, orders: 489 },
  { month: 'Dec', sales: 42600, orders: 534 },
];
