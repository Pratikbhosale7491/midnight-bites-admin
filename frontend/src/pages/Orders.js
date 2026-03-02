import { useState, useEffect } from 'react';
import API from '../api/axios';

const statusColors = {
  confirmed: '#ff6b35',
  preparing: '#007aff',
  delivered: '#34c759',
  cancelled: '#ff3b30',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [slot, setSlot] = useState('');
  const [downloading, setDownloading] = useState(false);

  const fetchOrders = () => {
    setLoading(true);
    let url = `/api/admin/orders?date=${date}`;
    if (slot) url += `&slot=${slot}`;
    API.get(url)
      .then(res => { setOrders(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchOrders(); }, [date, slot]);

  const updateStatus = async (orderId, status) => {
    await API.patch(`/api/admin/orders/${orderId}/status`, { status });
    fetchOrders();
  };

  const downloadCSV = async () => {
    setDownloading(true);
    try {
      const response = await API.get(`/api/admin/orders/export-csv?date=${date}`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `midnight-bites-orders-${date}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('No orders found for this date!');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🛒 Orders</h1>
        <button onClick={downloadCSV} style={styles.csvBtn} disabled={downloading}>
          {downloading ? 'Downloading...' : '📥 Download CSV'}
        </button>
      </div>

      {/* Filters */}
      <div style={styles.filters}>
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          style={styles.filterInput}
        />
        <select value={slot} onChange={e => setSlot(e.target.value)} style={styles.filterInput}>
          <option value="">All Slots</option>
          <option value="10:30 PM">10:30 PM</option>
          <option value="11:30 PM">11:30 PM</option>
          <option value="12:30 AM">12:30 AM</option>
        </select>
        <span style={styles.count}>{orders.length} orders</span>
      </div>

      {/* Orders Table */}
      {loading ? (
        <div style={styles.loading}>Loading orders... 🌙</div>
      ) : orders.length === 0 ? (
        <div style={styles.empty}>No orders found for this date 🌙</div>
      ) : (
        <div style={styles.tableContainer}>
          {orders.map(order => (
            <div key={order.order_id} style={styles.orderCard}>
              <div style={styles.orderHeader}>
                <span style={styles.orderId}>{order.order_id}</span>
                <span style={styles.orderTime}>
                  {new Date(order.created_at).toLocaleTimeString('en-IN')}
                </span>
                <select
                  value={order.status}
                  onChange={e => updateStatus(order.order_id, e.target.value)}
                  style={{ ...styles.statusSelect, color: statusColors[order.status] }}
                >
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div style={styles.orderDetails}>
                <div style={styles.studentInfo}>
                  <p style={styles.infoItem}>📧 {order.email}</p>
                  <p style={styles.infoItem}>📞 {order.phone}</p>
                  <p style={styles.infoItem}>🏠 {order.hostel_block}</p>
                  <p style={styles.infoItem}>⏰ {order.delivery_time}</p>
                  <p style={styles.infoItem}>💳 {order.payment_method}</p>
                </div>
                <div style={styles.items}>
                  {(typeof order.items === 'string' ? JSON.parse(order.items) : order.items).map((item, i) => (
                    <div key={i} style={styles.item}>
                      <span>{item.name} × {item.quantity}</span>
                      <span style={styles.itemPrice}>₹{(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={styles.totalRow}>
                    <span>Total</span>
                    <span style={styles.total}>₹{order.total_amount}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: '32px', color: '#fff' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  title: { fontSize: '28px', fontWeight: '800' },
  csvBtn: {
    background: '#34c759',
    color: '#fff',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '14px',
  },
  filters: { display: 'flex', gap: '12px', marginBottom: '24px', alignItems: 'center' },
  filterInput: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    color: '#fff',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '14px',
  },
  count: { color: '#888', fontSize: '14px', marginLeft: 'auto' },
  loading: { color: '#888', textAlign: 'center', marginTop: '60px' },
  empty: { color: '#888', textAlign: 'center', marginTop: '60px', fontSize: '18px' },
  tableContainer: { display: 'flex', flexDirection: 'column', gap: '16px' },
  orderCard: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  orderHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '14px 20px',
    background: '#2d2d4e',
  },
  orderId: { color: '#ff6b35', fontWeight: '700', fontSize: '14px', flex: 1 },
  orderTime: { color: '#888', fontSize: '13px' },
  statusSelect: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  orderDetails: { display: 'flex', gap: '24px', padding: '16px 20px', flexWrap: 'wrap' },
  studentInfo: { flex: 1, minWidth: '200px' },
  infoItem: { color: '#ccc', fontSize: '13px', marginBottom: '6px' },
  items: { flex: 1, minWidth: '200px' },
  item: { display: 'flex', justifyContent: 'space-between', color: '#ccc', fontSize: '14px', marginBottom: '6px' },
  itemPrice: { color: '#fff' },
  totalRow: { display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #2d2d4e', paddingTop: '8px', marginTop: '8px' },
  total: { color: '#34c759', fontWeight: '800', fontSize: '16px' },
};

export default Orders;