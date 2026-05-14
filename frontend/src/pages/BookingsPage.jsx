import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getBookings, createBooking, updateBooking, deleteBooking, getRides, getUsers } from '../api';

const EMPTY_BOOKING = { ride: '', passenger: '', seatsBooked: 1 };

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [rides, setRides] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editBooking, setEditBooking] = useState(null);
  const [form, setForm] = useState(EMPTY_BOOKING);

  const fetchAll = async () => {
    try {
      const [b, r, u] = await Promise.all([getBookings(), getRides({ status: 'active' }), getUsers()]);
      setBookings(b.data.data || []);
      setRides(r.data.data || []);
      setUsers((u.data.data || []).filter((x) => x.role === 'passenger'));
    } catch { toast.error('Failed to load data'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchAll(); }, []);

  const openAdd = () => { setForm(EMPTY_BOOKING); setEditBooking(null); setShowModal(true); };
  const openEdit = (b) => {
    setForm({ ride: b.ride?._id || b.ride, passenger: b.passenger?._id || b.passenger, seatsBooked: b.seatsBooked, status: b.status });
    setEditBooking(b); setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editBooking) { await updateBooking(editBooking._id, { status: form.status }); toast.success('Booking updated!'); }
      else { await createBooking(form); toast.success('Ride booked successfully!'); }
      setShowModal(false); fetchAll();
    } catch (err) { toast.error(err.response?.data?.message || 'Something went wrong'); }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try { await deleteBooking(id); toast.success('Booking cancelled'); fetchAll(); }
    catch { toast.error('Cancel failed'); }
  };

  const statusBadge = (s) => <span className={`badge badge-${s}`}>{s}</span>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Bookings</h1>
          <p className="page-subtitle">{bookings.length} booking(s) total</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Book a Ride</button>
      </div>

      {loading ? <div className="loading">Loading bookings...</div>
        : bookings.length === 0 ? (
          <div className="empty-state"><div className="empty-icon">📋</div><p>No bookings yet.</p></div>
        ) : (
          <div className="card-grid">
            {bookings.map((b) => (
              <div className="card" key={b._id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="ride-route" style={{ fontSize: '0.95rem' }}>
                    <span>{b.ride?.origin || '?'}</span>
                    <span className="route-arrow">→</span>
                    <span>{b.ride?.destination || '?'}</span>
                  </div>
                  {statusBadge(b.status)}
                </div>
                <div className="ride-meta">
                  <div className="ride-meta-row">👤 Passenger: <strong>{b.passenger?.name || 'N/A'}</strong></div>
                  <div className="ride-meta-row">📅 {b.ride?.date} at {b.ride?.time}</div>
                  <div className="ride-meta-row">💺 Seats booked: <strong>{b.seatsBooked}</strong></div>
                  <div className="ride-meta-row">💰 Total: <strong>Rs. {b.totalPrice}</strong></div>
                </div>
                <div className="card-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => openEdit(b)}>✏️ Update Status</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleCancel(b._id)}>✕ Cancel</button>
                </div>
              </div>
            ))}
          </div>
        )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{editBooking ? 'Update Booking' : 'Book a Ride'}</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleSubmit}>
              {!editBooking ? (
                <>
                  <div className="form-group"><label>Select Ride *</label>
                    <select className="form-control" value={form.ride} onChange={(e) => setForm({ ...form, ride: e.target.value })} required>
                      <option value="">-- Select an active ride --</option>
                      {rides.map((r) => (
                        <option key={r._id} value={r._id}>
                          {r.origin} → {r.destination} | {r.date} {r.time} | {r.availableSeats} seats | Rs.{r.pricePerSeat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group"><label>Passenger *</label>
                    <select className="form-control" value={form.passenger} onChange={(e) => setForm({ ...form, passenger: e.target.value })} required>
                      <option value="">-- Select passenger --</option>
                      {users.map((u) => <option key={u._id} value={u._id}>{u.name} ({u.email})</option>)}
                    </select>
                  </div>
                  <div className="form-group"><label>Seats to Book *</label>
                    <input type="number" min="1" max="8" className="form-control" value={form.seatsBooked}
                      onChange={(e) => setForm({ ...form, seatsBooked: +e.target.value })} required />
                  </div>
                </>
              ) : (
                <div className="form-group"><label>Booking Status</label>
                  <select className="form-control" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              )}
              <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">{editBooking ? 'Update' : 'Book Ride'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
