import { useState, useEffect } from 'react';
import API from '../api/axios';

const Menu = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMenu = () => {
    API.get('/api/admin/menu')
      .then(res => { setItems(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  };

  useEffect(() => { fetchMenu(); }, []);

  const toggleAvailability = async (id) => {
    await API.patch(`/api/admin/menu/${id}/toggle`);
    fetchMenu();
  };

  const updatePrice = async (id, currentPrice) => {
    const newPrice = prompt(`Enter new price (current: ₹${currentPrice})`);
    if (!newPrice || isNaN(newPrice)) return;
    await API.patch(`/api/admin/menu/${id}/price`, { price: parseFloat(newPrice) });
    fetchMenu();
  };

  const categories = [...new Set(items.map(i => i.category))];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🍽️ Menu Management</h1>
      <p style={styles.subtitle}>{items.length} items · Toggle availability or update prices</p>

      {categories.map(category => (
        <div key={category} style={styles.section}>
          <h2 style={styles.categoryTitle}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </h2>
          <div style={styles.grid}>
            {items.filter(i => i.category === category).map(item => (
              <div key={item.id} style={{
                ...styles.card,
                opacity: item.is_available ? 1 : 0.5
              }}>
                <img
                  src={item.image_url}
                  alt={item.name}
                  style={styles.image}
                  onError={e => e.target.src = 'https://via.placeholder.com/300x150?text=Food'}
                />
                <div style={styles.cardBody}>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  <div style={styles.cardFooter}>
                    <span style={styles.price}>₹{item.price}</span>
                    <div style={styles.actions}>
                      <button
                        onClick={() => updatePrice(item.id, item.price)}
                        style={styles.priceBtn}
                      >
                        ✏️ Price
                      </button>
                      <button
                        onClick={() => toggleAvailability(item.id)}
                        style={item.is_available ? styles.disableBtn : styles.enableBtn}
                      >
                        {item.is_available ? '🔴 Disable' : '🟢 Enable'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: { padding: '32px', color: '#fff' },
  title: { fontSize: '28px', fontWeight: '800', marginBottom: '4px' },
  subtitle: { color: '#888', fontSize: '14px', marginBottom: '32px' },
  section: { marginBottom: '32px' },
  categoryTitle: { fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#ff6b35' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' },
  card: {
    background: '#1a1a2e',
    border: '1px solid #2d2d4e',
    borderRadius: '12px',
    overflow: 'hidden',
  },
  image: { width: '100%', height: '140px', objectFit: 'cover' },
  cardBody: { padding: '14px' },
  itemName: { fontSize: '15px', marginBottom: '12px' },
  cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  price: { color: '#ff6b35', fontWeight: '700', fontSize: '16px' },
  actions: { display: 'flex', gap: '8px' },
  priceBtn: {
    background: '#2d2d4e',
    color: '#fff',
    border: 'none',
    padding: '6px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  disableBtn: {
    background: 'rgba(255,59,48,0.1)',
    color: '#ff3b30',
    border: '1px solid rgba(255,59,48,0.3)',
    padding: '6px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
  },
  enableBtn: {
    background: 'rgba(52,199,89,0.1)',
    color: '#34c759',
    border: '1px solid rgba(52,199,89,0.3)',
    padding: '6px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
  },
};

export default Menu;