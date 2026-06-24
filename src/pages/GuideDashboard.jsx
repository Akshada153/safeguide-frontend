import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from '../api'

export default function GuideDashboard() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    apiFetch('/bookings/guide')
      .then(data => setBookings(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  async function handleAction(bookingId, action) {
    try {
      const updated = await apiFetch(`/bookings/${bookingId}/${action}`, {
        method: 'PATCH',
      })
      setBookings(prev =>
        prev.map(b => b.id === bookingId ? { ...b, status: updated.status } : b)
      )
    } catch (err) {
      alert(err.message)
    }
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  const statusColors = {
    pending: 'bg-yellow-50 text-yellow-600',
    confirmed: 'bg-green-50 text-green-600',
    declined: 'bg-red-50 text-red-600',
    completed: 'bg-gray-50 text-gray-600',
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">SafeGuide</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Hi, {user.full_name}</span>
          <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Booking Requests</h2>

        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && bookings.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <p className="text-gray-500">No booking requests yet.</p>
          </div>
        )}

        <div className="grid gap-4">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{booking.tour_title}</h3>
                  <p className="text-gray-500 text-sm mt-1">Tourist: {booking.tourist_name}</p>
                  <p className="text-gray-400 text-sm mt-1">
                    {new Date(booking.booking_date).toLocaleDateString()} at {booking.start_time}
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[booking.status]}`}>
                  {booking.status}
                </span>
              </div>

              {booking.status === 'pending' && (
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => handleAction(booking.id, 'confirm')}
                    className="bg-green-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-green-700"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => handleAction(booking.id, 'decline')}
                    className="bg-red-50 text-red-600 text-sm px-4 py-2 rounded-lg hover:bg-red-100"
                  >
                    Decline
                  </button>
                </div>
              )}

              {booking.status === 'confirmed' && (
                <button
                  onClick={() => handleAction(booking.id, 'complete')}
                  className="mt-4 bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Mark Complete
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
