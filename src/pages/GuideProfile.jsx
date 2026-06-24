import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../api'

export default function GuideProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [guide, setGuide] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [bookingTour, setBookingTour] = useState(null)
  const [bookingDate, setBookingDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [bookingError, setBookingError] = useState('')
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [bookingLoading, setBookingLoading] = useState(false)

  useEffect(() => {
    apiFetch(`/guides/${id}`)
      .then(data => setGuide(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  async function handleBook(e) {
    e.preventDefault()
    setBookingError('')
    setBookingLoading(true)
    try {
      await apiFetch('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          tour_id: bookingTour.id,
          booking_date: bookingDate,
          start_time: startTime,
        }),
      })
      setBookingSuccess(true)
      setBookingTour(null)
    } catch (err) {
      setBookingError(err.message)
    } finally {
      setBookingLoading(false)
    }
  }

  if (loading) return <div className="p-10 text-gray-500">Loading...</div>
  if (error) return <div className="p-10 text-red-500">{error}</div>
  if (!guide) return null

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600 cursor-pointer" onClick={() => navigate('/guides')}>SafeGuide</h1>
        <button onClick={() => navigate('/guides')} className="text-sm text-blue-600 hover:underline">← Back to guides</button>
      </nav>

      <div className="max-w-3xl mx-auto py-10 px-4">
        <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">{guide.full_name}</h2>
          <p className="text-gray-500 text-sm mt-1">{guide.location_city}, {guide.location_country}</p>
          <p className="text-gray-600 mt-4">{guide.bio}</p>
          <div className="flex gap-2 mt-4 flex-wrap">
            {guide.languages.map(lang => (
              <span key={lang} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full">{lang}</span>
            ))}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-3">Available Tours</h3>

        {bookingSuccess && (
          <div className="bg-green-50 text-green-600 rounded-lg p-4 mb-4">
            Booking request sent! The guide will confirm shortly.
            <button onClick={() => navigate('/my-bookings')} className="ml-2 underline">View my bookings</button>
          </div>
        )}

        {guide.tours.length === 0 && (
          <p className="text-gray-500">This guide has no active tours yet.</p>
        )}

        <div className="grid gap-4">
          {guide.tours.map(tour => (
            <div key={tour.id} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{tour.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{tour.description}</p>
                  <p className="text-gray-400 text-xs mt-2">{tour.duration_minutes} minutes</p>
                </div>
                <div className="text-right">
                  <p className="text-blue-600 font-semibold">${(tour.price_cents / 100).toFixed(2)}</p>
                  <button
                    onClick={() => { setBookingTour(tour); setBookingSuccess(false); setBookingError('') }}
                    className="mt-2 bg-blue-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-blue-700"
                  >
                    Book
                  </button>
                </div>
              </div>

              {bookingTour?.id === tour.id && (
                <form onSubmit={handleBook} className="mt-4 border-t pt-4 space-y-3">
                  <div className="flex gap-3">
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 mb-1 block">Date</label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={e => setBookingDate(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-xs text-gray-500 mb-1 block">Start Time</label>
                      <input
                        type="time"
                        value={startTime}
                        onChange={e => setStartTime(e.target.value)}
                        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                      />
                    </div>
                  </div>
                  {bookingError && <p className="text-red-500 text-sm">{bookingError}</p>}
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                      {bookingLoading ? 'Booking...' : 'Confirm Booking'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingTour(null)}
                      className="text-sm text-gray-500 hover:underline px-4 py-2"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
