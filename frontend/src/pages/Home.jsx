import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getRides, getUsers, getBookings } from '../api';

export default function Home() {
  const [stats, setStats] = useState({ rides: 0, users: 0, bookings: 0, activeRides: 0 });

  useEffect(() => {
    Promise.all([getRides(), getUsers(), getBookings()]).then(([r, u, b]) => {
      const rides = r.data.data || [];
      setStats({
        rides: rides.length,
        users: (u.data.data || []).length,
        bookings: (b.data.data || []).length,
        activeRides: rides.filter((ri) => ri.status === 'active').length,
      });
    }).catch(() => {});
  }, []);

  return (
    <div>
      <div className="hero">
        <h1>
          Share Rides,<br />
          <span className="highlight">Save Together</span>
        </h1>
        <p>
          Campus Carpooling connects students going the same way.
          Less fuel, less cost, more community.
        </p>
        <div className="hero-actions">
          <Link to="/rides" className="btn btn-primary">🔍 Browse Rides</Link>
          <Link to="/users" className="btn btn-secondary">👤 Register</Link>
        </div>
      </div>

      <hr className="hero-divider" />

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.rides}</div>
          <div className="stat-label">Total Rides Posted</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--success)' }}>{stats.activeRides}</div>
          <div className="stat-label">Active Rides</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--accent2)' }}>{stats.users}</div>
          <div className="stat-label">Registered Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: 'var(--warning)' }}>{stats.bookings}</div>
          <div className="stat-label">Total Bookings</div>
        </div>
      </div>

      <div className="card-grid">
        <div className="card">
          <h3>🚗 Post a Ride</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Are you driving to campus? Share your route and earn while helping fellow students.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/rides" className="btn btn-primary btn-sm">Post Ride →</Link>
          </div>
        </div>
        <div className="card">
          <h3>🎓 Find a Ride</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Search for available rides from nearby locations to your university.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/rides" className="btn btn-secondary btn-sm">Search Rides →</Link>
          </div>
        </div>
        <div className="card">
          <h3>📋 My Bookings</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
            Track all your upcoming and past rides in one place.
          </p>
          <div style={{ marginTop: '1rem' }}>
            <Link to="/bookings" className="btn btn-secondary btn-sm">View Bookings →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
