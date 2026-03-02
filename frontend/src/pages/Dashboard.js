import { useState, useEffect } from 'react';
import API from '../api/axios';

const StatCard = ({ icon, title, value, color }) => (
  <div style={styles.statCard}>
    <div style={styles.statIcon}>{icon}</div>
    <div>
      <p style={styles.statTitle}>{title}</p>
      <h2 style={{ ...styles.statValue, color }}>{value}</h2>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/api/admin/stats')
      .then(res => { setStats(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.loading}>Loading... 🌙</div>;

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 Dashboard</h1>
      <p style={styles.date}>{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

      {/* Stat Cards */}
      <div style={styles.statsGrid}>
        <StatCard icon="🛒" title="Today's Orders" value={stats?.today?.orders || 0} color="#ff6b35" />
        <StatCard icon="💰" title="Today's Revenue" value={`₹${stats?.today?.revenue || 0}`} color="#34c759" />
        <StatCard icon="⏰" title="Delivery Slots" value={stats?.today?.slotWise?.length || 0} color="#007aff" />
      </div>

      {/* Slot wise breakdown */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Orders by Delivery Slot</h2>
        <div style={styles.slotGrid}>
          {['10:30 PM', '11:30 PM', '12:30 AM'].map(slot => {
            const slotData = stats?.today?.slotWise?.find(s => s.delivery_time === slot);
            return (
              <div key={slot} style={styles.slotCard}>
                <p style={styles.slotTime}>⏰ {slot}</p>
                <h3 style={styles.slotCount}>{slotData?.count || 0}</h3>
                <p style={styles.slotLabel}>orders</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Orders */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Recent Orders</h2>
        <div style={styles.table}>
          <div style={styles.tableHeader}>
            <span>Order ID</span>
            <span>Student</span>
            <span>Block</span>
            <span>Slot</span>
            <span>Amount</span>
            <span>Status</span>
          </div>
          {stats?.recentOrders?.map(order => (
            <div key={order.order_id} style={styles.tableRow}>
              <span style={styles.orderId}>{order.order_id}</span>
              <span style={styles.cell}>{order.email}</span>
              <span style={styles.cell}>{order.hostel_block}</span>
              <span style={styles.cell}>{order.delivery_time}</span>
              <span style={{ ...styles.cell, color: '#34c759' }}>₹{order.total_amount}</span>
              <span style={styles.statusBadge}>{order.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', color: '#fff' },
  title: { fontSize: '28px', fontWeight: '800', marginBottom: '4px' },
  date: { color: '#888', marginBottom: '32px', fontSize: '14px' },
  statsGrid: { display: 'flex', gap: '20px', marginBottom: '32px', flexWrap: 'wrap' },
  statCard: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flex: 1,
    minWidth: '200px',
  },
  statIcon: { fontSize: '36px' },
  statTitle: { color: '#888', fontSize: '13px', marginBottom: '4px' },
  statValue: { fontSize: '32px', fontWeight: '800' },
  section: { marginBottom: '32px' },
  sectionTitle: { fontSize: '18px', fontWeight: '700', marginBottom: '16px' },
  slotGrid: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  slotCard: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    padding: '20px 32px',
    textAlign: 'center',
    flex: 1,
    minWidth: '150px',
  },
  slotTime: { color: '#888', fontSize: '13px', marginBottom: '8px' },
  slotCount: { fontSize: '36px', fontWeight: '800', color: '#ff6b35' },
  slotLabel: { color: '#888', fontSize: '12px' },
  table: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 2fr 1fr 1fr 1fr 1fr',
    padding: '12px 20px',
    background: '#2d2d4e',
    color: '#888',
    fontSize: '13px',
    gap: '8px',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 2fr 1fr 1fr 1fr 1fr',
    padding: '14px 20px',
    borderBottom: '1px solid #2d2d4e',
    fontSize: '14px',
    gap: '8px',
    alignItems: 'center',
  },
  orderId: { color: '#ff6b35', fontWeight: '600', fontSize: '12px' },
  cell: { color: '#ccc' },
  statusBadge: {
    background: 'rgba(52,199,89,0.1)',
    color: '#34c759',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    display: 'inline-block',
  },
  loading: { color: '#888', textAlign: 'center', marginTop: '100px', fontSize: '18px' },
};

export default Dashboard;