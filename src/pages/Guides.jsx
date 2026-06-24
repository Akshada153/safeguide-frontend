import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiFetch } from '../api'

export default function Guides() {
  const navigate = useNavigate()
  const [guides, setGuides] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  useEffect(() => {
    apiFetch('/guides')
      .then(data => setGuides(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-600">SafeGuide</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">Hi, {user.full_name}</span>
          <button onClick={() => navigate('/my-bookings')} className="text-sm text-blue-600 hover:underline">My Bookings</button>
          <button onClick={logout} className="text-sm text-red-500 hover:underline">Logout</button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-10 px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Browse Guides</h2>

        {loading && <p className="text-gray-500">Loading guides...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid gap-4">
          {guides.map(guide => (
            <div
              key={guide.id}
              onClick={() => navigate(`/guides/${guide.id}`)}
              className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{guide.full_name}</h3>
                  <p className="text-gray-500 text-sm mt-1">{guide.location_city}, {guide.location_country}</p>
                  <p className="text-gray-600 text-sm mt-2">{guide.bio}</p>
                  <div className="flex gap-2 mt-3 flex-wrap">
                    {guide.languages.map(lang => (
                      <span key={lang} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full">{lang}</span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-blue-600 font-semibold">${(guide.base_price_cents / 100).toFixed(2)}</p>
                  <p className="text-gray-400 text-xs">per tour</p>
                </div>
              </div>
            </div>
          ))}
          {!loading && guides.length === 0 && (
            <p className="text-gray-500">No guides found.</p>
          )}
        </div>
      </div>
    </div>
  )
}
