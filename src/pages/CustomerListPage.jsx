import React, { useEffect, useState } from 'react';
import api from '../api';

const safeDisplay = (val) => {
  if (val === null || val === undefined) return '';
  if (['string', 'number', 'boolean'].includes(typeof val)) return val;
  try {
    return JSON.stringify(val);
  } catch {
    return String(val);
  }
};

const looksLikeTransaction = (obj) =>
  obj && typeof obj === 'object' && 'items' in obj && 'total' in obj && 'finalTotal' in obj;

const CustomerListPage = ({ navigate, customers = [], setCustomers }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Remove duplicates by ID before displaying
  const uniqueCustomers = Array.isArray(customers)
    ? customers.filter(
        (c, i, self) => i === self.findIndex(other => other.id === c.id)
      )
    : [];

  useEffect(() => {
    if (!Array.isArray(customers)) return;
    const invalid = customers.find(c => looksLikeTransaction(c));
    if (invalid) console.warn('Unexpected data:', invalid);
  }, [customers]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!setCustomers) return;
      setLoading(true);
      try {
        const cs = await api.listCustomers();
        if (active) {
          if (Array.isArray(cs)) {
            // Remove duplicates on load
            const filtered = cs.filter(
              (c, i, self) => i === self.findIndex(other => other.id === c.id)
            );
            setCustomers(filtered);
          } else {
            setError('Unexpected data from server');
          }
        }
      } catch {
        setError('Error loading customers');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [setCustomers]);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      const cs = await api.listCustomers();
      const filtered = Array.isArray(cs)
        ? cs.filter((c, i, self) => i === self.findIndex(other => other.id === c.id))
        : [];
      setCustomers(filtered);
    } catch {
      setError('Failed refreshing customers');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="customer-page">
      <div className="customer-header">
        <h2>Customers</h2>
        <div className="customer-buttons">
          <button className="button" onClick={() => navigate('home')}>Back</button>
          <button className="button" onClick={() => navigate('order')}>Open POS</button>
          <button className="button" onClick={handleRefresh} disabled={loading}>
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>
      </div>

      <div className="customer-container">
        {error && <div className="error">{error}</div>}

        {loading && !uniqueCustomers.length ? (
          <div className="loading">Loading customers...</div>
        ) : !Array.isArray(uniqueCustomers) ? (
          <div className="error">Unexpected data format.</div>
        ) : uniqueCustomers.length === 0 ? (
          <div className="no-data">No customers found.</div>
        ) : (
          <table className="customer-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Contact</th>
                <th>Visits</th>
              </tr>
            </thead>
            <tbody>
              {uniqueCustomers.map(c => (
                <tr key={c.id}>
                  <td>{safeDisplay(c.id)}</td>
                  <td>{safeDisplay(c.name)}</td>
                  <td>{safeDisplay(c.contact)}</td>
                  <td>{safeDisplay(c.transactions ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
       <footer className="app-footer">
        <p>
          ☕ Created by <strong>Group 1</strong> — Free Elective Project © 2025
        </p>
      </footer>
    </div>
  );
};

export default CustomerListPage;
