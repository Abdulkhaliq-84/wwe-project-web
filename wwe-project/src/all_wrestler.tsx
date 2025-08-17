import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiUrl, getImageUrl, API_ENDPOINTS } from './api/config'

type Wrestler = {
  id: string
  name: string
  biography: string
  signatureMoves?: string
  imagePath?: string
}

const GRADIENT_COLORS = [
  { from: 'from-blue-500', to: 'to-blue-600' },
  { from: 'from-rose-500', to: 'to-rose-600' },
  { from: 'from-emerald-500', to: 'to-emerald-600' },
  { from: 'from-indigo-500', to: 'to-indigo-600' },
  { from: 'from-cyan-500', to: 'to-cyan-600' },
  { from: 'from-amber-500', to: 'to-amber-600' },
  { from: 'from-purple-500', to: 'to-purple-600' },
  { from: 'from-red-500', to: 'to-red-600' },
]

function AllWrestler() {
  const [wrestlers, setWrestlers] = useState<Wrestler[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    fetchWrestlers()
  }, [])

  const fetchWrestlers = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch(apiUrl(API_ENDPOINTS.wrestlers))
      
      if (!response.ok) {
        throw new Error(`Failed to fetch wrestlers: ${response.status}`)
      }
      
      const data = await response.json()
      setWrestlers(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load wrestlers')
      console.error('Error fetching wrestlers:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleReadMore = (wrestlerId: string) => {
    navigate(`/wrestler/${wrestlerId}`)
  }

  const getGradientColors = (index: number) => {
    return GRADIENT_COLORS[index % GRADIENT_COLORS.length]
  }

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength).trim() + '...'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white text-center">All Wrestlers</h1>
          <div className="mt-10 flex justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
          </div>
          <p className="mt-4 text-center text-gray-400">Loading wrestlers...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white text-center">All Wrestlers</h1>
          <div className="mt-10 text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
              <p className="font-bold">Error Loading Wrestlers</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={fetchWrestlers}
              className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-white text-center">All Wrestlers</h1>
        <p className="mt-2 text-sm text-gray-400 text-center">
          {wrestlers.length === 0 
            ? 'No wrestlers found. Add some wrestlers to get started!' 
            : `Showing ${wrestlers.length} wrestler${wrestlers.length !== 1 ? 's' : ''}`
          }
        </p>

        {wrestlers.length === 0 ? (
          <div className="mt-10 text-center">
            <div className="bg-gray-800 border border-gray-600 text-gray-300 px-4 py-8 rounded-lg max-w-md mx-auto">
              <p className="font-bold mb-2">No Wrestlers Yet</p>
              <p className="text-sm mb-4">Add your first wrestler to get started!</p>
              <button
                onClick={() => navigate('/add-wrestler')}
                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Add Wrestler
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {wrestlers.map((wrestler, index) => {
              const gradientColors = getGradientColors(index)
              return (
                <div 
                  key={wrestler.id} 
                  className="relative flex w-full flex-col rounded-xl bg-white bg-clip-border text-gray-700 shadow-md hover:shadow-xl transition-all duration-300 min-h-[400px] transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => handleReadMore(wrestler.id)}
                >
                  {/* Image or Gradient Header */}
                  <div className="relative mx-4 -mt-6 h-40 overflow-hidden rounded-xl text-white shadow-lg shadow-blue-gray-500/40 group-hover:shadow-2xl transition-shadow duration-300 cursor-pointer">
                    {wrestler.imagePath ? (
                      <img
                        src={getImageUrl(wrestler.imagePath)!}
                        alt={wrestler.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        onError={(e) => {
                          // Fallback to gradient if image fails to load
                          const target = e.target as HTMLImageElement
                          target.style.display = 'none'
                          const parent = target.parentElement
                          if (parent) {
                            parent.className += ` bg-gradient-to-r ${gradientColors.from} ${gradientColors.to}`
                          }
                        }}
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-r ${gradientColors.from} ${gradientColors.to} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                        <span className="text-2xl font-bold transition-transform duration-300 group-hover:scale-125">{wrestler.name.charAt(0)}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Content */}
                  <div className="p-4 flex-grow flex flex-col justify-between cursor-pointer">
                    <div>
                      <h5 className="mb-2 block font-sans text-lg font-bold leading-snug tracking-normal text-blue-gray-900 antialiased transition-colors duration-300 group-hover:text-blue-600">
                        {wrestler.name}
                      </h5>
                      <p className="block font-sans text-sm font-light leading-relaxed text-gray-600 mb-3">
                        {truncateText(wrestler.biography, 100)}
                      </p>
                    </div>
                    {wrestler.signatureMoves && (
                      <div className="mb-2">
                        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Signature Moves</span>
                        <p className="text-xs text-gray-500 mt-1">
                          {truncateText(wrestler.signatureMoves, 60)}
                        </p>
                      </div>
                    )}
                  </div>
                  
                  {/* Action Button */}
                  <div className="p-4 pt-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation() // Prevent card click
                        handleReadMore(wrestler.id)
                      }}
                      className="w-full rounded-lg bg-blue-500 py-2 px-4 text-center font-sans text-sm font-bold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 active:bg-blue-700 group-hover:bg-blue-600 group-hover:transform group-hover:scale-105 cursor-pointer"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default AllWrestler