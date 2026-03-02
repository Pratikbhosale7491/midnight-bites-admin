import { useState, useEffect } from 'react';
import API from '../api/axios';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/api/admin/users')
      .then(res => { setUsers(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>👥 Users</h1>
      <p style={styles.count}>{users.length} registered students</p>

      <div style={styles.table}>
        <div style={styles.tableHeader}>
          <span>#</span>
          <span>Email</span>
          <span>Phone</span>
          <span>Hostel Block</span>
          <span>Joined</span>
        </div>
        {loading ? (
          <div style={styles.loading}>Loading... 🌙</div>
        ) : (
          users.map((user, i) => (
            <div key={user.id} style={styles.tableRow}>
              <span style={styles.num}>{i + 1}</span>
              <span style={styles.cell}>{user.email}</span>
              <span style={styles.cell}>{user.phone}</span>
              <span style={styles.block}>{user.hostel_block}</span>
              <span style={styles.date}>
                {new Date(user.created_at).toLocaleDateString('en-IN')}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', color: '#fff' },
  title: { fontSize: '28px', fontWeight: '800', marginBottom: '4px' },
  count: { color: '#888', fontSize: '14px', marginBottom: '24px' },
  table: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '0.3fr 2fr 1.2fr 1.2fr 1fr',
    padding: '12px 20px',
    background: '#2d2d4e',
    color: '#888',
    fontSize: '13px',
    gap: '8px',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '0.3fr 2fr 1.2fr 1.2fr 1fr',
    padding: '14px 20px',
    borderBottom: '1px solid #2d2d4e',
    fontSize: '14px',
    gap: '8px',
    alignItems: 'center',
  },
  num: { color: '#888' },
  cell: { color: '#ccc' },
  block: {
    background: 'rgba(255,107,53,0.1)',
    color: '#ff6b35',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    display: 'inline-block',
  },
  date: { color: '#888', fontSize: '13px' },
  loading: { padding: '40px', textAlign: 'center', color: '#888' },
};

export default Users;