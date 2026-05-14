import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getRides, createRide, updateRide, deleteRide, getUsers } from '../api';

const EMPTY_RIDE = {
  driver: '', origin: '', destination: '', date: '', time: '',
  availableSeats: 1, pricePerSeat: 0, status: 'active', notes: '',
};

export default function RidesPage() {
  const [rides, setRides] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editRide, setEditRide] = useState(null);
  const [form, setForm] = useState(EMPTY_RIDE);
  const [search, setSearch] = useState({ origin: '', destination: '', date: '' });

  const fetchRides = async () => {
    try {
      const params = {};
      if (search.origin) params.origin = search.origin;
      if (search.destination) params.destination = search.destination;
      if (search.date) params.date = search.date;
      const res = await getRides(params);
      setRides(res.data.data || []);
    } catch {
      toast.error('Failed to load rides');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers((res.data.data || []).filter((u) => u.role === 'driver'));
    } catch {}
  };

  useEffect(() => { fetchRides(); fetchUsers(); }, []);

  const openAdd = () => { setForm(EMPTY_RIDE); setEditRide(null); setShowModal(true); };
  const openEdit = (ride) => {
    setForm({
      driver: ride.driver?._id || ride.driver,
      origin: ride.origin, destination: ride.destination,
      date: ride.date, time: ride.time,
      availableSeats: ride.availableSeats, pricePerSeat: ride.pricePerSeat,
      status: ride.status, notes: ride.notes || '',
    });
    setEditRide(ride);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editRide) {
        await updateRide(editRide._id, form);
        toast.success('Ride updated!');
      } else {
        await createRide(form);
        toast.success('Ride posted!');
      }
      setShowModal(false);
      fetchRides();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this ride?')) return;
    try {
      await deleteRide(id);
      toast.success('Ride deleted');
      fetchRides();
    } catch {
      toast.error('Delete failed');
    }
  };

  const statusBadge = (s) => <span className={`badge badge-${s}`}>{s}</span>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Rides</h1>
          <p className="page-subtitle">{rides.length} ride(s) found</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Post Ride</button>
      </div>

      {/* Search */}
      <div className="search-bar">
        <input className="form-control" placeholder="From (origin)" value={search.origin}
          onChange={(e) => setSearch({ ...search, origin: e.target.value })} />
        <input className="form-control" placeholder="To (destination)" value={search.destination}
          onChange={(e) => setSearch({ ...search, destination: e.target.value })} />
        <input type="date" className="form-control" value={search.date}
          onChange={(e) => setSearch({ ...search, date: e.target.value })} />
        <button className="btn btn-secondary" onClick={fetchRides}>Search</button>
        <button className="btn btn-secondary" onClick={() => { setSearch({ origin: '', destination: '', date: '' }); setTimeout(fetchRides, 0); }}>Clear</button>
      </div>

      {loading ? (
        <div className="loading">Loading rides...</div>
      ) : rides.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🚗</div>
          <p>No rides found. Be the first to post one!</p>
        </div>
      ) : (
        <div className="card-grid">
          {rides.map((ride) => (
            <div className="card" key={ride._id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div className="ride-route">
                  <span>{ride.origin}</span>
                  <span className="route-arrow">→</span>
                  <span>{ride.destination}</span>
                </div>
                {statusBadge(ride.status)}
              </div>
              <div className="ride-meta">
                <div className="ride-meta-row">📅 <strong>{ride.date}</strong> at <strong>{ride.time}</strong></div>
                <div className="ride-meta-row">💺 <strong>{ride.availableSeats}</strong> seats available</div>
                <div className="ride-meta-row">💰 Rs. <strong>{ride.pricePerSeat}</strong> per seat</div>
                <div className="ride-meta-row">👤 Driver: <strong>{ride.driver?.name || 'N/A'}</strong></div>
                {ride.notes && <div className="ride-meta-row">📝 {ride.notes}</div>}
              </div>
              <div className="card-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(ride)}>✏️ Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(ride._id)}>🗑 Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editRide ? 'Edit Ride' : 'Post a Ride'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Driver *</label>
                <select className="form-control" value={form.driver} onChange={(e) => setForm({ ...form, driver: e.target.value })} required>
                  <option value="">-- Select Driver --</option>
                  {users.map((u) => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Pickup Location *</label>
                  <input className="form-control" value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Destination *</label>
                  <input className="form-control" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date *</label>
                  <input type="date" className="form-control" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Time *</label>
                  <input type="time" className="form-control" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Available Seats *</label>
                  <input type="number" min="1" max="8" className="form-control" value={form.availableSeats} onChange={(e) => setForm({ ...form, availableSeats: +e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Price Per Seat (Rs.) *</label>
                  <input type="number" min="0" className="form-control" value={form.pricePerSeat} onChange={(e) => setForm({ ...form, pricePerSeat: +e.target.value })} required />
                </div>
              </div>
              {editRide && (
                <div className="form-group">
                  <label>Status</label>
                  <select className="form-control" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="active">Active</option>
                    <option value="full">Full</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              )}
              <div className="form-group">
                <label>Notes</label>
                <input className="form-control" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Any additional info..." />
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editRide ? 'Update Ride' : 'Post Ride'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
