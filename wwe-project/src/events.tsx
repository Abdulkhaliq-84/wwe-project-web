import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  CalendarIcon, 
  MapPinIcon, 
  TrophyIcon,
  UserGroupIcon 
} from '@heroicons/react/24/outline'

type Event = {
  id: string
  name: string
  description: string
  date: string
  location: string
  venue: string
  eventType: 'Premium Live Event' | 'Weekly Show' | 'Digital Show' | 'Special Event'
  status: 'Upcoming' | 'Live' | 'Completed'
  network?: string
  capacity?: number
  mainEvent?: string
  imagePath?: string
}

const EVENT_TYPE_COLORS = {
  'Premium Live Event': { bg: 'bg-gradient-to-r from-red-500 to-red-600', text: 'text-red-100', badge: 'bg-red-500' },
  'Special Event': { bg: 'bg-gradient-to-r from-purple-500 to-purple-600', text: 'text-purple-100', badge: 'bg-purple-500' },
  'Weekly Show': { bg: 'bg-gradient-to-r from-blue-500 to-blue-600', text: 'text-blue-100', badge: 'bg-blue-500' },
  'Digital Show': { bg: 'bg-gradient-to-r from-green-500 to-green-600', text: 'text-green-100', badge: 'bg-green-500' }
}

const STATUS_COLORS = {
  'Upcoming': { bg: 'bg-yellow-500', text: 'text-yellow-900' },
  'Live': { bg: 'bg-red-500', text: 'text-white', pulse: true },
  'Completed': { bg: 'bg-gray-500', text: 'text-white' }
}

// WWE Premium Live Events - Real 2025 Schedule and Results
const MOCK_EVENTS: Event[] = [
  // Completed Premium Live Events
  {
    id: '1',
    name: 'Royal Rumble 2025',
    description: 'The road to WrestleMania begins with the annual Royal Rumble matches featuring 30 superstars each competing for championship opportunities at WrestleMania.',
    date: '2025-02-01T20:00:00Z',
    location: 'Indianapolis, IN',
    venue: 'Lucas Oil Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 67431,
    mainEvent: '30-Man & 30-Woman Royal Rumble Matches',
    imagePath: '/royal%20rumble.jpg'
  },
  {
    id: '2',
    name: 'Elimination Chamber 2025',
    description: 'The most destructive structure in WWE returns with dual Elimination Chamber matches featuring top superstars.',
    date: '2025-03-01T20:00:00Z',
    location: 'Toronto, Canada',
    venue: 'Rogers Centre',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 49000,
    mainEvent: 'Six-man Elimination Chamber Match',
    imagePath: '/Elimination_Chamber_2025.png'
  },
  {
    id: '3',
    name: 'WrestleMania 41',
    description: 'The Grandest Stage of Them All returns for two nights of incredible action. First WrestleMania to livestream on Netflix internationally.',
    date: '2025-04-19T20:00:00Z',
    location: 'Las Vegas, NV',
    venue: 'Allegiant Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network / Netflix',
    capacity: 65000,
    mainEvent: 'Night 1: CM Punk vs. Roman Reigns & Seth Rollins',
    imagePath: '/WrestleMania_41.png'
  },
  {
    id: '4',
    name: 'Backlash 2025',
    description: 'The fallout from WrestleMania continues with championship matches and settling scores from The Grandest Stage of Them All.',
    date: '2025-05-10T19:00:00Z',
    location: 'St. Louis, MO',
    venue: 'Enterprise Center',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 19150,
    mainEvent: 'John Cena vs. Randy Orton - Undisputed WWE Championship',
    imagePath: '/Blacklash.png'
  },
  {
    id: '5',
    name: 'Money in the Bank 2025',
    description: 'Climb the ladder of opportunity as superstars compete for guaranteed championship opportunities in the iconic Money in the Bank ladder matches.',
    date: '2025-06-07T20:00:00Z',
    location: 'Inglewood, CA',
    venue: 'Intuit Dome',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 18000,
    mainEvent: 'Cody Rhodes & Jey Uso vs. John Cena & Logan Paul',
    imagePath: '/mony%20in%20bank.webp'
  },
  {
    id: '6',
    name: 'Night of Champions 2025',
    description: 'Every championship on the line in one spectacular night with title matches and championship opportunities.',
    date: '2025-06-28T19:00:00Z',
    location: 'Riyadh, Saudi Arabia',
    venue: 'Kingdom Arena',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 25000,
    mainEvent: 'John Cena vs. CM Punk - Undisputed WWE Championship',
    imagePath: '/night-of-champions-2025.webp'
  },
  {
    id: '7',
    name: 'SummerSlam 2025',
    description: 'The Biggest Party of the Summer returns for two nights of championship action. First two-night SummerSlam in WWE history.',
    date: '2025-08-02T20:00:00Z',
    location: 'East Rutherford, NJ',
    venue: 'MetLife Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    network: 'Peacock / WWE Network',
    capacity: 82500,
    mainEvent: 'Night 1: CM Punk vs. GUNTHER, Night 2: Cody Rhodes vs. John Cena (Street Fight)',
    imagePath: '/SummerSlam_2025.png'
  },

  // Upcoming Premium Live Events
  {
    id: '8',
    name: 'Clash at the Castle 2025',
    description: 'WWE\'s return to France after Lyon 2024 with championship action and international superstars.',
    date: '2025-08-31T19:00:00Z',
    location: 'Paris, France',
    venue: 'La Défense Arena',
    eventType: 'Premium Live Event',
    status: 'Upcoming',
    network: 'Peacock / WWE Network',
    capacity: 40000,

    imagePath: '/Clash_logo_white.png'
  },
  {
    id: '9',
    name: 'Bash in Berlin 2025',
    description: 'WWE\'s first major Premium Live Event in Berlin with high-impact matches and championship action.',
    date: '2025-09-15T19:00:00Z',
    location: 'Berlin, Germany',
    venue: 'Mercedes-Benz Arena',
    eventType: 'Premium Live Event',
    status: 'Upcoming',
    network: 'Peacock / WWE Network',
    capacity: 17000,

    imagePath: '/bash%20in%20berlin.jpg'
  },
  {
    id: '10',
    name: 'Bad Blood 2025',
    description: 'Return of the grudge-match themed event with rivalries reaching their boiling point.',
    date: '2025-10-05T20:00:00Z',
    location: 'TBA',
    venue: 'TBA',
    eventType: 'Premium Live Event',
    status: 'Upcoming',
    network: 'Peacock / WWE Network',
    capacity: 20000,

    imagePath: '/bad%20blood.jpg'
  },
  {
    id: '11',
    name: 'Crown Jewel 2025',
    description: 'First Crown Jewel outside Saudi Arabia, taking place in Australia with championship matches.',
    date: '2025-10-11T19:00:00Z',
    location: 'Perth, Australia',
    venue: 'RAC Arena',
    eventType: 'Premium Live Event',
    status: 'Upcoming',
    network: 'Peacock / WWE Network',
    capacity: 15500,
    imagePath: '/WWE-Crown-Jewel-Perth-logo.png'
  },
  {
    id: '12',
    name: 'Survivor Series: WarGames 2025',
    description: 'First Survivor Series in an outdoor stadium featuring traditional elimination matches and WarGames brutality.',
    date: '2025-11-29T20:00:00Z',
    location: 'San Diego, CA',
    venue: 'Petco Park',
    eventType: 'Premium Live Event',
    status: 'Upcoming',
    network: 'Peacock / WWE Network',
    capacity: 42445,

    imagePath: '/Survivor_Series_War_Games.png'
  }
]

function Events() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<'All' | 'Upcoming' | 'Live' | 'Completed'>('All')
  const [typeFilter, setTypeFilter] = useState<'All' | 'Premium Live Event' | 'Special Event'>('All')
  const navigate = useNavigate()

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // For now, use mock data. Replace this with actual API call when backend is ready
      // const response = await fetch(apiUrl(API_ENDPOINTS.events))
      // const data = await response.json()
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      setEvents(MOCK_EVENTS)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events')
      console.error('Error fetching events:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return {
      date: date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true 
      })
    }
  }

  const filteredEvents = events.filter(event => {
    if (filter !== 'All' && event.status !== filter) return false
    if (typeFilter !== 'All' && event.eventType !== typeFilter) return false
    return true
  })

  const handleEventClick = (eventId: string) => {
    navigate(`/event/${eventId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white text-center">WWE Events</h1>
          <div className="mt-10 flex justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
          </div>
          <p className="mt-4 text-center text-gray-400">Loading events...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-white text-center">WWE Events</h1>
          <div className="mt-10 text-center">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
              <p className="font-bold">Error Loading Events</p>
              <p className="text-sm">{error}</p>
            </div>
            <button
              onClick={fetchEvents}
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
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">WWE Events</h1>
          <p className="text-xl text-gray-400">
            Experience the excitement live - from weekly shows to premium live events
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="text-gray-400 font-medium">Status:</span>
            {(['All', 'Upcoming', 'Live', 'Completed'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  filter === status
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-2">
            <span className="text-gray-400 font-medium">Type:</span>
            {(['All', 'Premium Live Event', 'Special Event'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  typeFilter === type
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <CalendarIcon className="mx-auto h-16 w-16 text-gray-500 mb-4" />
            <h3 className="text-xl font-medium text-gray-400 mb-2">No Events Found</h3>
            <p className="text-gray-500">
              {filter === 'All' && typeFilter === 'All'
                ? 'No events are currently scheduled.'
                : 'No events match your current filters.'
              }
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => {
              const formatted = formatDate(event.date)
              const typeColors = EVENT_TYPE_COLORS[event.eventType]
              const statusColors = STATUS_COLORS[event.status]
              
              return (
                <div
                  key={event.id}
                  className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer group"
                  onClick={() => handleEventClick(event.id)}
                >
                  {/* Event Image */}
                  {event.imagePath && (
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img 
                        src={event.imagePath} 
                        alt={event.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                  )}
                  
                  {/* Event Header with Gradient */}
                  <div className={`${typeColors.bg} p-6 ${typeColors.text} relative`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${typeColors.badge} text-white`}>
                        {event.eventType}
                      </span>
                      <div className="flex items-center space-x-1">
                        <span 
                          className={`px-2 py-1 rounded-full text-xs font-bold ${statusColors.bg} ${statusColors.text} ${
                            'pulse' in statusColors && statusColors.pulse ? 'animate-pulse' : ''
                          }`}
                        >
                          {event.status === 'Live' && '🔴 '}{event.status}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold mb-2 group-hover:scale-105 transition-transform">
                      {event.name}
                    </h3>
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-4 text-sm opacity-90">
                        <div className="flex items-center space-x-1">
                          <CalendarIcon className="h-4 w-4" />
                          <span>{formatted.date}</span>
                        </div>
                      </div>
                      {event.network && (
                        <div className="text-xs opacity-80 bg-black/20 px-2 py-1 rounded-full inline-block">
                          📺 {event.network}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="p-6 space-y-4">
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {event.description}
                    </p>

                    {/* Location */}
                    <div className="flex items-start space-x-2 text-gray-400">
                      <MapPinIcon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-white">{event.venue}</p>
                        <p className="text-sm">{event.location}</p>
                      </div>
                    </div>

                    {/* Main Event */}
                    {event.mainEvent && (
                      <div className="flex items-center space-x-2 text-gray-400">
                        <TrophyIcon className="h-5 w-5 flex-shrink-0 text-yellow-500" />
                        <div>
                          <p className="text-sm font-medium text-gray-300">Main Event</p>
                          <p className="text-sm text-white">{event.mainEvent}</p>
                        </div>
                      </div>
                    )}

                    {/* Event Info */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                      {event.capacity && (
                        <div className="flex items-center space-x-1 text-gray-400">
                          <UserGroupIcon className="h-4 w-4" />
                          <span className="text-sm">{event.capacity.toLocaleString()} capacity</span>
                        </div>
                      )}
                    </div>

                    {/* Action Button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleEventClick(event.id)
                      }}
                      className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-200 group-hover:bg-blue-600"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-400">
              {events.filter(e => e.status === 'Upcoming').length}
            </div>
            <div className="text-sm text-gray-400">Upcoming Events</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-gray-400">
              {events.filter(e => e.status === 'Completed').length}
            </div>
            <div className="text-sm text-gray-400">Completed Events</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-red-400">
              {events.filter(e => e.eventType === 'Premium Live Event').length}
            </div>
            <div className="text-sm text-gray-400">Premium Live Events</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400">
              {events.filter(e => e.eventType === 'Special Event').length}
            </div>
            <div className="text-sm text-gray-400">Special Events</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Events
