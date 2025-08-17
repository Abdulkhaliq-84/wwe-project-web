import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { apiUrl, getImageUrl, API_ENDPOINTS } from './api/config'

type Wrestler = {
  id: string
  name: string
  biography: string
  signatureMoves?: string
  imagePath?: string
}

function WrestlerDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [wrestler, setWrestler] = useState<Wrestler | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      fetchWrestler(id)
    }
  }, [id])

  const fetchWrestler = async (wrestlerId: string) => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(apiUrl(`${API_ENDPOINTS.wrestlers}/${wrestlerId}`))
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Wrestler not found')
        }
        throw new Error(`Failed to fetch wrestler: ${response.status}`)
      }
      
      const data = await response.json()
      setWrestler(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load wrestler')
      console.error('Error fetching wrestler:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
          </div>
          <p className="mt-4 text-center text-gray-400">Loading wrestler details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
              <p className="font-bold">Error Loading Wrestler</p>
              <p className="text-sm">{error}</p>
            </div>
            <div className="mt-6 space-x-4">
              <button
                onClick={() => navigate('/all-wrestlers')}
                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
              >
                Back to All Wrestlers
              </button>
              <button
                onClick={() => id && fetchWrestler(id)}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!wrestler) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center text-white">
            <p>Wrestler not found</p>
            <button
              onClick={() => navigate('/all-wrestlers')}
              className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Back to All Wrestlers
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/all-wrestlers')}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-2" />
          Back to All Wrestlers
        </button>

        {/* Main Content */}
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            {/* Image Section */}
            <div className="md:w-1/2">
              {wrestler.imagePath ? (
                <img
                  src={getImageUrl(wrestler.imagePath)!}
                  alt={wrestler.name}
                  className="w-full h-96 md:h-full object-cover"
                  onError={(e) => {
                    // Fallback to gradient if image fails to load
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    const parent = target.parentElement
                    if (parent) {
                      parent.innerHTML = `
                        <div class="w-full h-96 md:h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                          <span class="text-6xl font-bold text-white">${wrestler.name.charAt(0)}</span>
                        </div>
                      `
                    }
                  }}
                />
              ) : (
                <div className="w-full h-96 md:h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <span className="text-6xl font-bold text-white">{wrestler.name.charAt(0)}</span>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="md:w-1/2 p-8">
              <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
                WWE Superstar
              </div>
              <h1 className="mt-2 text-3xl font-bold text-gray-900 leading-8">
                {wrestler.name}
              </h1>
              
              <div className="mt-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">Biography</h2>
                <p className="text-gray-600 leading-relaxed">
                  {wrestler.biography}
                </p>
              </div>

              {wrestler.signatureMoves && (
                <div className="mt-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-3">Signature Moves</h2>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-gray-700">
                      {wrestler.signatureMoves}
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => navigate('/all-wrestlers')}
                    className="flex-1 sm:flex-none bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded transition-colors"
                  >
                    View All Wrestlers
                  </button>
                  <button
                    onClick={() => navigate('/add-wrestler')}
                    className="flex-1 sm:flex-none bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded transition-colors"
                  >
                    Add New Wrestler
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats or Info Section (Optional Enhancement) */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Career Highlights</h3>
            <p className="text-gray-600 text-sm">
              View championship history and career achievements.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Match History</h3>
            <p className="text-gray-600 text-sm">
              Explore recent matches and performance statistics.
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Fan Favorites</h3>
            <p className="text-gray-600 text-sm">
              Most popular moves and memorable moments.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WrestlerDetail
