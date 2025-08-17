import { useState, useEffect, type ChangeEvent, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiUrl, apiRequestFormData, API_ENDPOINTS, isAuthenticated } from './api/config'

type WrestlerFormData = {
  name: string
  biography: string
  signatureMoves: string
  imageFile: File | null
}

function AddWrestler() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState<WrestlerFormData>({
    name: '',
    biography: '',
    signatureMoves: '',
    imageFile: null,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  // Check authentication on component mount
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/signin')
    }
  }, [navigate])

  function handleInputChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files && event.target.files[0] ? event.target.files[0] : null
    setFormData((prev) => ({ ...prev, imageFile: file }))
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage(null)

    // Basic client-side validation
    if (!formData.name.trim()) {
      setMessage('Please enter the wrestler name.')
      return
    }
    if (!formData.biography.trim()) {
      setMessage('Please enter the biography.')
      return
    }

    try {
      setIsSubmitting(true)

      // Check authentication before submitting
      if (!isAuthenticated()) {
        setMessage('You must be logged in to add a wrestler.')
        navigate('/signin')
        return
      }

      // Prepare payload for API
      const payload = new FormData()
      payload.append('name', formData.name)
      payload.append('biography', formData.biography)
      payload.append('signatureMoves', formData.signatureMoves)
      if (formData.imageFile) payload.append('image', formData.imageFile)

      // Send authenticated request
      const response = await apiRequestFormData(
        apiUrl(API_ENDPOINTS.wrestlers), 
        payload
      )

      if (response.ok) {
        setMessage('Wrestler added successfully!')
        
        // Reset form
        setFormData({ name: '', biography: '', signatureMoves: '', imageFile: null })
        ;(document.getElementById('image') as HTMLInputElement | null)?.value &&
          ((document.getElementById('image') as HTMLInputElement).value = '')
        
        // Redirect to wrestlers list after a short delay
        setTimeout(() => {
          navigate('/all-wrestlers')
        }, 1500)
      } else {
        const errorData = await response.text()
        setMessage(`Failed to add wrestler: ${errorData}`)
      }
    } catch (error: any) {
      console.error('Error:', error)
      if (error.message.includes('Authentication required')) {
        setMessage('Your session has expired. Please sign in again.')
        navigate('/signin')
      } else {
        setMessage(error.message || 'Something went wrong. Please try again.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="mt-6 text-3xl font-bold text-white">Add Wrestler</h1>
          <p className="mt-2 text-sm text-gray-400">Enter details for a new wrestler</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300">
            Wrestler Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="e.g., John Doe"
              className="mt-1 appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-400 text-white bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="biography" className="block text-sm font-medium text-gray-300">
            Biography
            </label>
            <textarea
              id="biography"
              name="biography"
              value={formData.biography}
              onChange={handleInputChange}
              required
              rows={5}
              placeholder="Write a short biography..."
              className="mt-1 appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-400 text-white bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="signatureMoves" className="block text-sm font-medium text-gray-300">
            Signature Moves
            </label>
            <textarea
              id="signatureMoves"
              name="signatureMoves"
              value={formData.signatureMoves}
              onChange={handleInputChange}
              rows={3}
              placeholder="List signature moves, separated by commas or new lines"
              className="mt-1 appearance-none relative block w-full px-3 py-3 border border-gray-600 placeholder-gray-400 text-white bg-gray-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-300">
            Wrestler Image
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="mt-1 block w-full rounded-lg border border-gray-600 bg-gray-800 text-gray-300 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:text-white file:px-4 file:py-2 file:text-sm file:font-medium hover:file:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            {formData.imageFile ? (
              <p className="mt-2 text-sm text-gray-400">Selected: {formData.imageFile.name}</p>
            ) : null}
          </div>

          {message ? (
            <div
              role="status"
              className={`rounded-lg px-4 py-2 text-sm ${
                message.toLowerCase().includes('success')
                  ? 'bg-green-900/30 text-green-300 border border-green-800'
                  : 'bg-amber-900/30 text-amber-300 border border-amber-800'
              }`}
            >
              {message}
            </div>
          ) : null}

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105 hover:shadow-lg disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Information'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddWrestler