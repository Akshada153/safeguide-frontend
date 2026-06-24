import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from '../api'

export default function MyBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    apiFetch('/bookings/my')
      .then(data => setBookings(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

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
    cancelled: 'bg-gray-50 text-gray-400',
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600 cursor-pointer" onClick={() => navigate('/guides')}>SafeGuide</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Hi, {user.full_name}</span>
          <button onClick={() => navigate('/guides')} className="text-sm text-blue-600 hover:underline">Browse Guides</button>
          <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">My Bookings</h2>

        {loading && <p className="text-gray-500">Loading...</p>}

        {!loading && bookings.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <p className="text-gray-500">No bookings yet.</p>
            <button onClick={() => navigate('/guides')} className="mt-4 text-blue-600 hover:underline text-sm">Browse guides</button>
          </div>
        )}

        <div className="grid gap-4">
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-800">{booking.tour_title}</h3>
                  <p className="text-gray-500 text-sm mt-1">Guide: {booking.guide_name}</p>
                  <p className="text-gray-400 text-sm mt-1">
                    {new Date(booking.booking_date).toLocaleDateString()} at {booking.start_time}
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-medium ${statusColors[booking.status]}`}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
