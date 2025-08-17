import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeftIcon,
  CalendarIcon, 
  MapPinIcon, 
  TrophyIcon,
  UserGroupIcon,
  ShareIcon,
  HeartIcon
} from '@heroicons/react/24/outline'
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid'

type Match = {
  id: string
  participants: string[]
  matchType: string
  title?: string
  result?: string
  duration?: string
}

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
  matches?: Match[]
  attendance?: number
  rating?: number
  highlights?: string[]
}

// Real WWE Event Details - 2025 Schedule and Results
const MOCK_EVENT_DETAILS: Record<string, Event> = {
  '1': {
    id: '1',
    name: 'Royal Rumble 2025',
    description: 'The road to WrestleMania begins with the annual Royal Rumble matches featuring 30 superstars each competing for championship opportunities at WrestleMania.',
    date: '2025-02-01T20:00:00Z',
    location: 'Indianapolis, IN',
    venue: 'Lucas Oil Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 67431,
    attendance: 65200,
    rating: 4.6,
    mainEvent: '30-Man & 30-Woman Royal Rumble Matches',
    imagePath: '/royal%20rumble.jpg',
    matches: [
      {
        id: '1',
        participants: ['30 Men including Jey Uso', 'Roman Reigns', 'CM Punk', 'Seth Rollins', 'John Cena'],
        matchType: '30-Man Royal Rumble Match',
        result: 'Jey Uso wins',
        duration: '58:45'
      },
      {
        id: '2',
        participants: ['30 Women including Charlotte Flair', 'Rhea Ripley', 'Bianca Belair', 'Roxanne Perez', 'Nia Jax'],
        matchType: '30-Woman Royal Rumble Match',
        result: 'Charlotte Flair wins',
        duration: '52:30'
      },
      {
        id: '3',
        participants: ['Cody Rhodes', 'Kevin Owens'],
        matchType: 'Singles Match',
        title: 'Undisputed WWE Championship',
        result: 'Cody Rhodes retains',
        duration: '28:15'
      }
    ],
    highlights: [
      'Charlotte Flair won the Women\'s Royal Rumble Match',
      'Jey Uso won the Men\'s Royal Rumble Match',
      'Records set by Roxanne Perez (longest time) and Nia Jax (most eliminations)',
      'Cody Rhodes successfully defended the Undisputed WWE Championship'
    ]
  },
  '2': {
    id: '2',
    name: 'Elimination Chamber 2025',
    description: 'The most destructive structure in WWE returns with dual Elimination Chamber matches featuring top superstars.',
    date: '2025-03-01T20:00:00Z',
    location: 'Toronto, Canada',
    venue: 'Rogers Centre',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 49000,
    attendance: 47800,
    rating: 4.5,
    mainEvent: 'Six-man Elimination Chamber Match',
    imagePath: '/Elimination_Chamber_2025.png',
    matches: [
      {
        id: '1',
        participants: ['John Cena', 'CM Punk', 'Drew McIntyre', 'Logan Paul', 'Damian Priest', 'Seth Rollins'],
        matchType: 'Elimination Chamber Match',
        title: 'Six-man Elimination Chamber',
        result: 'John Cena wins',
        duration: '32:45'
      },
      {
        id: '2',
        participants: ['Rhea Ripley', 'Liv Morgan', 'Alexa Bliss', 'Bayley', 'Naomi', 'Roxanne Perez'],
        matchType: 'Elimination Chamber Match',
        title: 'Women\'s Elimination Chamber',
        result: 'Rhea Ripley wins',
        duration: '26:30'
      },
      {
        id: '3',
        participants: ['Cody Rhodes', 'Kevin Owens'],
        matchType: 'Singles Match',
        title: 'Undisputed WWE Championship',
        result: 'Cody Rhodes retains',
        duration: '24:20'
      }
    ],
    highlights: [
      'Six-man Chamber featured John Cena, CM Punk, Drew McIntyre, Logan Paul, Damian Priest, and Seth Rollins',
      'John Cena overcame five elite opponents to win the Chamber match',
      'Rhea Ripley triumphed in the Women\'s Elimination Chamber',
      'Cody Rhodes successfully defended his Undisputed WWE Championship'
    ]
  },
  '3': {
    id: '3',
    name: 'WrestleMania 41',
    description: 'The Grandest Stage of Them All returns for two nights of incredible action. First WrestleMania to livestream on Netflix internationally.',
    date: '2025-04-19T20:00:00Z',
    location: 'Las Vegas, NV',
    venue: 'Allegiant Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 65000,
    attendance: 65000,
    rating: 4.9,
    mainEvent: 'Night 1: CM Punk vs. Roman Reigns & Seth Rollins',
    imagePath: '/WrestleMania_41.png',
    matches: [
      {
        id: '1',
        participants: ['CM Punk', 'Roman Reigns', 'Seth Rollins'],
        matchType: 'Triple Threat Match',
        title: 'World Heavyweight Championship',
        result: 'CM Punk wins',
        duration: '35:20'
      },
      {
        id: '2',
        participants: ['Cody Rhodes', 'John Cena'],
        matchType: 'Singles Match',
        title: 'Undisputed WWE Championship',
        result: 'Cody Rhodes retains',
        duration: '32:45'
      },
      {
        id: '3',
        participants: ['Rhea Ripley', 'Bianca Belair'],
        matchType: 'Singles Match',
        title: 'Women\'s World Championship',
        result: 'Rhea Ripley retains',
        duration: '22:15'
      }
    ],
    highlights: [
      'Night 1: CM Punk defeated Roman Reigns & Seth Rollins in a Triple Threat',
      'Night 2: Cody Rhodes defeated John Cena to retain the Undisputed WWE Championship',
      'First WrestleMania to livestream on Netflix internationally',
      'Two nights of incredible action at Allegiant Stadium'
    ]
  },
  '4': {
    id: '4',
    name: 'Backlash 2025',
    description: 'The fallout from WrestleMania continues with championship matches and settling scores from The Grandest Stage of Them All.',
    date: '2025-05-10T19:00:00Z',
    location: 'St. Louis, MO',
    venue: 'Enterprise Center',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 19150,
    attendance: 18800,
    rating: 4.3,
    mainEvent: 'John Cena vs. Randy Orton - Undisputed WWE Championship',
    imagePath: '/Blacklash.png',
    matches: [
      {
        id: '1',
        participants: ['John Cena', 'Randy Orton'],
        matchType: 'Singles Match',
        title: 'Undisputed WWE Championship',
        result: 'John Cena defended successfully',
        duration: '26:15'
      },
      {
        id: '2',
        participants: ['Rhea Ripley', 'Bianca Belair'],
        matchType: 'Singles Match',
        title: 'Women\'s World Championship',
        result: 'Rhea Ripley retains',
        duration: '19:30'
      },
      {
        id: '3',
        participants: ['CM Punk', 'Seth Rollins'],
        matchType: 'Singles Match',
        result: 'CM Punk wins',
        duration: '22:45'
      }
    ],
    highlights: [
      'John Cena defended the Undisputed WWE Championship against Randy Orton',
      'Post-WrestleMania championship matches and storyline developments',
      'CM Punk continued his dominant run after WrestleMania',
      'Rhea Ripley successfully defended her Women\'s World Championship'
    ]
  },
  '5': {
    id: '5',
    name: 'Money in the Bank 2025',
    description: 'Climb the ladder of opportunity as superstars compete for guaranteed championship opportunities in the iconic Money in the Bank ladder matches.',
    date: '2025-06-07T20:00:00Z',
    location: 'Inglewood, CA',
    venue: 'Intuit Dome',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 18000,
    attendance: 17500,
    rating: 4.4,
    mainEvent: 'Cody Rhodes & Jey Uso vs. John Cena & Logan Paul',
    imagePath: '/mony%20in%20bank.webp',
    matches: [
      {
        id: '1',
        participants: ['Cody Rhodes & Jey Uso', 'John Cena & Logan Paul'],
        matchType: 'Tag Team Match',
        title: 'Main Event',
        result: 'Cody Rhodes & Jey Uso win',
        duration: '24:30'
      },
      {
        id: '2',
        participants: ['6 Men including Seth Rollins', 'CM Punk', 'Drew McIntyre'],
        matchType: 'Money in the Bank Ladder Match',
        title: 'Men\'s Money in the Bank',
        result: 'Seth Rollins wins',
        duration: '18:45'
      },
      {
        id: '3',
        participants: ['6 Women including Liv Morgan', 'Rhea Ripley', 'Bianca Belair'],
        matchType: 'Money in the Bank Ladder Match',
        title: 'Women\'s Money in the Bank',
        result: 'Liv Morgan wins',
        duration: '16:20'
      }
    ],
    highlights: [
      'Cody Rhodes & Jey Uso defeated John Cena & Logan Paul in the main event',
      'Seth Rollins won the Men\'s Money in the Bank ladder match',
      'Liv Morgan captured the Women\'s Money in the Bank briefcase',
      'MITB ladder matches delivered spectacular high-flying action'
    ]
  },
  '6': {
    id: '6',
    name: 'Night of Champions 2025',
    description: 'Every championship on the line in one spectacular night with title matches and championship opportunities.',
    date: '2025-06-28T19:00:00Z',
    location: 'Riyadh, Saudi Arabia',
    venue: 'Kingdom Arena',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 25000,
    attendance: 24500,
    rating: 4.2,
    mainEvent: 'John Cena vs. CM Punk - Undisputed WWE Championship',
    imagePath: '/night-of-champions-2025.webp',
    matches: [
      {
        id: '1',
        participants: ['John Cena', 'CM Punk'],
        matchType: 'Singles Match',
        title: 'Undisputed WWE Championship',
        result: 'John Cena defended successfully',
        duration: '28:20'
      },
      {
        id: '2',
        participants: ['King of the Ring Tournament Finalists'],
        matchType: 'Tournament Final',
        title: 'King of the Ring',
        result: 'Tournament winner crowned',
        duration: '22:45'
      },
      {
        id: '3',
        participants: ['Queen of the Ring Tournament Finalists'],
        matchType: 'Tournament Final',
        title: 'Queen of the Ring',
        result: 'Tournament winner crowned',
        duration: '19:30'
      }
    ],
    highlights: [
      'John Cena defended the Undisputed WWE Championship against CM Punk',
      'King and Queen of the Ring tournament finals took place',
      'Championship matches with special attractions in Saudi Arabia',
      'Historic tournament crownings in the Kingdom Arena'
    ]
  },
  '7': {
    id: '7',
    name: 'SummerSlam 2025',
    description: 'The Biggest Party of the Summer returns for two nights of championship action. First two-night SummerSlam in WWE history.',
    date: '2025-08-02T20:00:00Z',
    location: 'East Rutherford, NJ',
    venue: 'MetLife Stadium',
    eventType: 'Premium Live Event',
    status: 'Completed',
    capacity: 82500,
    attendance: 81200,
    rating: 4.8,
    mainEvent: 'Night 1: CM Punk vs. GUNTHER, Night 2: Cody Rhodes vs. John Cena (Street Fight)',
    imagePath: '/SummerSlam_2025.png',
    matches: [
      {
        id: '1',
        participants: ['CM Punk', 'GUNTHER'],
        matchType: 'Singles Match',
        title: 'World Heavyweight Championship',
        result: 'CM Punk defeated GUNTHER',
        duration: '31:20'
      },
      {
        id: '2',
        participants: ['Seth Rollins', 'CM Punk'],
        matchType: 'Money in the Bank Cash-In',
        title: 'World Heavyweight Championship',
        result: 'Seth Rollins cashed in and won',
        duration: '8:45'
      },
      {
        id: '3',
        participants: ['Cody Rhodes', 'John Cena'],
        matchType: 'Street Fight',
        title: 'Undisputed WWE Championship',
        result: 'Cody Rhodes defeated John Cena',
        duration: '35:20'
      }
    ],
    highlights: [
      'Night 1: CM Punk defeated GUNTHER then Seth Rollins cashed in',
      'Night 2: Cody Rhodes defeated John Cena in a Street Fight',
      'First two-night SummerSlam in WWE history',
      'Seth Rollins pulled off a shocking Money in the Bank cash-in'
    ]
  },
  '8': {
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
    mainEvent: 'Championship Matches in Paris',
    imagePath: '/Clash_logo_white.png',
    highlights: [
      'WWE\'s return to France after Lyon 2024',
      'Championship action in the City of Light',
      'International superstars showcase in Paris',
      'European Premium Live Event expansion'
    ]
  },
  '9': {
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
    mainEvent: 'TBA - European Championship Showcase',
    imagePath: '/bash%20in%20berlin.jpg',
    highlights: [
      'WWE\'s first major PLE in Berlin',
      'Historic debut in Germany\'s capital',
      'High-impact championship showcase',
      'Details forthcoming for this groundbreaking event'
    ]
  },
  '10': {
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
    mainEvent: 'TBA - Grudge Matches',
    imagePath: '/bad%20blood.jpg',
    highlights: [
      'Return of the grudge-match themed event',
      'Rivalries reach their boiling point',
      'Hell in a Cell and stipulation matches expected',
      'Details forthcoming for this returning event'
    ]
  },
  '11': {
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
    imagePath: '/WWE-Crown-Jewel-Perth-logo.png',
    highlights: [
      'First Crown Jewel outside Saudi Arabia',
      'Historic debut in Perth, Australia',
      'Championship matches in the Southern Hemisphere',
      'International expansion of Crown Jewel brand'
    ]
  },
  '12': {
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
    mainEvent: 'WarGames & Survivor Series Matches',
    imagePath: '/Survivor_Series_War_Games.png',
    highlights: [
      'First Survivor Series in an outdoor stadium',
      'Traditional elimination matches return',
      'WarGames double cage brutality',
      'Historic outdoor venue in San Diego'
    ]
  }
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

function EventDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    if (id) {
      fetchEventDetail(id)
    }
  }, [id])

  const fetchEventDetail = async (eventId: string) => {
    try {
      setLoading(true)
      setError(null)
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const eventData = MOCK_EVENT_DETAILS[eventId]
      if (!eventData) {
        throw new Error('Event not found')
      }
      
      setEvent(eventData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load event details')
      console.error('Error fetching event details:', err)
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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event?.name,
        text: event?.description,
        url: window.location.href,
      })
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-white"></div>
          </div>
          <p className="mt-4 text-center text-gray-400">Loading event details...</p>
        </div>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
            <p className="font-bold">Error Loading Event</p>
            <p className="text-sm">{error || 'Event not found'}</p>
          </div>
          <button
            onClick={() => navigate('/events')}
            className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Back to Events
          </button>
        </div>
      </div>
    )
  }

  const formatted = formatDate(event.date)
  const typeColors = EVENT_TYPE_COLORS[event.eventType]
  const statusColors = STATUS_COLORS[event.status]

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/events')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-6 transition-colors"
        >
          <ArrowLeftIcon className="h-5 w-5" />
          <span>Back to Events</span>
        </button>

        {/* Event Image */}
        {event.imagePath && (
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden mb-8">
            <img 
              src={event.imagePath} 
              alt={event.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4">
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">{event.name}</h1>
              <p className="text-gray-200 text-lg">{formatted.date}</p>
            </div>
          </div>
        )}

        {/* Event Header */}
        <div className={`${typeColors.bg} rounded-xl p-8 ${typeColors.text} mb-8`}>
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${typeColors.badge} text-white`}>
                  {event.eventType}
                </span>
                <span 
                  className={`px-3 py-1 rounded-full text-sm font-bold ${statusColors.bg} ${statusColors.text} ${
                    'pulse' in statusColors && statusColors.pulse ? 'animate-pulse' : ''
                  }`}
                >
                  {event.status === 'Live' && '🔴 '}{event.status}
                </span>
                {event.rating && event.status === 'Completed' && (
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-300">⭐</span>
                    <span className="text-sm font-medium">{event.rating}/5</span>
                  </div>
                )}
              </div>
              
              {!event.imagePath && <h1 className="text-4xl lg:text-5xl font-bold mb-4">{event.name}</h1>}
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm opacity-90">
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-5 w-5" />
                                            <span>{formatted.date}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPinIcon className="h-5 w-5" />
                  <span>{event.venue}, {event.location}</span>
                </div>
                {event.capacity && (
                  <div className="flex items-center space-x-2">
                    <UserGroupIcon className="h-5 w-5" />
                    <span>{event.capacity.toLocaleString()} capacity</span>
                  </div>
                )}
                {event.attendance && (
                  <div className="flex items-center space-x-2">
                    <UserGroupIcon className="h-5 w-5" />
                    <span>{event.attendance.toLocaleString()} attendance</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 lg:mt-0 lg:ml-8 flex space-x-3">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              >
                {isFavorite ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-400" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                <span className="text-sm">Favorite</span>
              </button>
              
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
              >
                <ShareIcon className="h-5 w-5" />
                <span className="text-sm">Share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">About This Event</h2>
              <p className="text-gray-300 leading-relaxed">{event.description}</p>
            </div>

            {/* Matches */}
            {event.matches && event.matches.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-6">Match Card</h2>
                <div className="space-y-4">
                  {event.matches.map((match, index) => (
                    <div key={match.id} className="bg-gray-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="text-gray-400 text-sm">Match {index + 1}</span>
                            {match.title && (
                              <>
                                <span className="text-gray-500">•</span>
                                <TrophyIcon className="h-4 w-4 text-yellow-500" />
                                <span className="text-yellow-400 text-sm font-medium">{match.title}</span>
                              </>
                            )}
                          </div>
                          <h3 className="text-white font-medium">
                            {match.participants.join(' vs. ')}
                          </h3>
                          <p className="text-gray-400 text-sm">{match.matchType}</p>
                        </div>
                        {match.duration && (
                          <span className="text-gray-400 text-sm">{match.duration}</span>
                        )}
                      </div>
                      {match.result && (
                        <div className="mt-2 px-3 py-1 bg-green-600 text-green-100 text-sm rounded-full inline-block">
                          Result: {match.result}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Highlights */}
            {event.highlights && event.highlights.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-6">
                <h2 className="text-xl font-bold text-white mb-4">Event Highlights</h2>
                <ul className="space-y-2">
                  {event.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <span className="text-yellow-400 text-lg">•</span>
                      <span className="text-gray-300">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-gray-800 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Event Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Event Type</span>
                  <span className="text-white text-sm">{event.eventType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Status</span>
                  <span className="text-white text-sm">{event.status}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Venue</span>
                  <span className="text-white text-sm">{event.venue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Location</span>
                  <span className="text-white text-sm">{event.location}</span>
                </div>
                {event.network && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Network</span>
                    <span className="text-white text-sm">📺 {event.network}</span>
                  </div>
                )}
                {event.capacity && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Capacity</span>
                    <span className="text-white text-sm">{event.capacity.toLocaleString()}</span>
                  </div>
                )}
                {event.attendance && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Attendance</span>
                    <span className="text-white text-sm">{event.attendance.toLocaleString()}</span>
                  </div>
                )}
                {event.matches && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Matches</span>
                    <span className="text-white text-sm">{event.matches.length}</span>
                  </div>
                )}
                {event.rating && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Rating</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="text-white text-sm">{event.rating}/5</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EventDetail
