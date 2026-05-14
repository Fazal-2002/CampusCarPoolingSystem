import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getUsers, createUser, updateUser, deleteUser } from '../api';

const EMPTY_USER = { name: '', email: '', phone: '', role: 'passenger', vehicleDetails: { model: '', plateNumber: '', seats: '' } };

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState(EMPTY_USER);

  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data.data || []);
    } catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(); }, []);

  const openAdd = () => { setForm(EMPTY_USER); setEditUser(null); setShowModal(true); };
  const openEdit = (u) => {
    setForm({ name: u.name, email: u.email, phone: u.phone, role: u.role, vehicleDetails: u.vehicleDetails || { model: '', plateNumber: '', seats: '' } });
    setEditUser(u); setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editUser) { await updateUser(editUser._id, form); toast.success('User updated!'); }
      else { await createUser(form); toast.success('User registered!'); }
      setShowModal(false); fetchUsers();
    } catch (err) { toast.error(err.response?.data?.message || 'Something went wrong'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try { await deleteUser(id); toast.success('User deleted'); fetchUsers(); }
    catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">{users.length} registered user(s)</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Register User</button>
      </div>

      {loading ? <div className="loading">Loading users...</div>
        : users.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">👤</div><p>No users yet.</p></div>
        ) : (
          <div className="card-grid">
            {users.map((u) => (
              <div className="card" key={u._id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '1.1rem' }}>{u.name}</h3>
                  <span className={`badge badge-${u.role}`}>{u.role}</span>
                </div>
                <div className="ride-meta" style={{ marginTop: '0.75rem' }}>
                  <div className="ride-meta-row">📧 {u.email}</div>
                  <div className="ride-meta-row">📱 {u.phone}</div>
                  {u.role === 'driver' && u.vehicleDetails?.model && (
                    <>
                      <div className="ride-meta-row">🚗 {u.vehicleDetails.model} — {u.vehicleDetails.plateNumber}</div>
                      <div className="ride-meta-row">💺 {u.vehicleDetails.seats} seats</div>
                    </>
                  )}
                </div>
                <div className="card-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(u)}>✏️ Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(u._id)}>🗑 Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editUser ? 'Edit User' : 'Register User'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Full Name *</label>
                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
              <div className="form-group"><label>Email *</label>
                <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
              <div className="form-row">
                <div className="form-group"><label>Phone (10 digits) *</label>
                  <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></div>
                <div className="form-group"><label>Role *</label>
                  <select className="form-control" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                    <option value="passenger">Passenger</option>
                    <option value="driver">Driver</option>
                  </select></div>
              </div>
              {form.role === 'driver' && (
                <>
                  <div className="form-group"><label>Vehicle Model</label>
                    <input className="form-control" placeholder="e.g. Toyota Axio" value={form.vehicleDetails.model}
                      onChange={(e) => setForm({ ...form, vehicleDetails: { ...form.vehicleDetails, model: e.target.value } })} /></div>
                  <div className="form-row">
                    <div className="form-group"><label>Plate Number</label>
                      <input className="form-control" placeholder="e.g. CAB-1234" value={form.vehicleDetails.plateNumber}
                        onChange={(e) => setForm({ ...form, vehicleDetails: { ...form.vehicleDetails, plateNumber: e.target.value } })} /></div>
                    <div className="form-group"><label>Total Seats</label>
                      <input type="number" min="1" max="8" className="form-control" value={form.vehicleDetails.seats}
                        onChange={(e) => setForm({ ...form, vehicleDetails: { ...form.vehicleDetails, seats: +e.target.value } })} /></div>
                  </div>
                </>
              )}
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editUser ? 'Update' : 'Register'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
