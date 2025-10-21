'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { db, auth } from '../../lib/firebaseConfig'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'

export default function Feedback() {
	const router = useRouter()
	const [isVisible, setIsVisible] = useState(false)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [submitSuccess, setSubmitSuccess] = useState(false)
	const [submitError, setSubmitError] = useState('')
	const [firebaseStatus, setFirebaseStatus] = useState('checking')
	
	useEffect(() => {
		setIsVisible(true)
		
		// Test Firebase connection on component mount
		const testFirebaseConnection = async () => {
			try {
				console.log('Testing Firebase connection...')
				console.log('DB:', db)
				console.log('Auth:', auth)
				
				if (!db) {
					setFirebaseStatus('error')
					console.error('Firebase DB not initialized')
					return
				}
				
				// Try to create a test collection reference
				const testCollection = collection(db, 'test')
				console.log('Test collection created:', testCollection)
				setFirebaseStatus('connected')
			} catch (error) {
				console.error('Firebase connection test failed:', error)
				setFirebaseStatus('error')
			}
		}
		
		testFirebaseConnection()
	}, [])

	const [formData, setFormData] = useState({
		name: '',
		email: '',
		feedbackType: 'general',
		rating: 5,
		subject: '',
		message: '',
		includeContact: false
	})

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value
		}))
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		setSubmitError('')
		setIsSubmitting(true)
		
		// Validate required fields
		if (!formData.subject.trim() || !formData.message.trim()) {
			setSubmitError('Please fill in all required fields.')
			setIsSubmitting(false)
			return
		}

		try {
			// Test Firebase connection first
			console.log('Testing Firebase connection...')
			console.log('DB object:', db)
			console.log('Auth object:', auth)
			
			// Check if we can access Firebase
			if (!db) {
				throw new Error('Firebase database not initialized')
			}
			
			const currentUser = auth.currentUser
			console.log('Current user:', currentUser)
			
			const docData = {
				user: currentUser?.email || formData.email || 'anonymous',
				name: formData.includeContact ? formData.name || null : null,
				email: formData.includeContact ? (formData.email || currentUser?.email || null) : (currentUser?.email || null),
				type: formData.feedbackType,
				rating: formData.rating,
				subject: formData.subject,
				message: formData.message,
				status: 'pending',
				createdAt: serverTimestamp()
			}
			
			console.log('Submitting feedback with data:', docData)
			console.log('Collection reference:', collection(db, 'feedback'))
			
			// Test if we can create a collection reference
			const feedbackCollection = collection(db, 'feedback')
			console.log('Collection created:', feedbackCollection)
			
			// Submit the document
			const docRef = await addDoc(feedbackCollection, docData)
			console.log('Document added with ID:', docRef.id)
			
			setSubmitSuccess(true)
			// Reset form after 3 seconds
			setTimeout(() => {
				setSubmitSuccess(false)
				setFormData({
					name: '',
					email: '',
					feedbackType: 'general',
					rating: 5,
					subject: '',
					message: '',
					includeContact: false
				})
			}, 3000)
		} catch (err) {
			console.error('Detailed error:', err)
			console.error('Error code:', err.code)
			console.error('Error message:', err.message)
			console.error('Error stack:', err.stack)
			
			let errorMessage = 'Failed to submit feedback. '
			
			if (err.code === 'permission-denied') {
				errorMessage += 'Permission denied. Please check Firebase security rules.'
			} else if (err.code === 'unavailable') {
				errorMessage += 'Firebase is currently unavailable. Please try again later.'
			} else if (err.code === 'unauthenticated') {
				errorMessage += 'Authentication required. Please sign in and try again.'
			} else {
				errorMessage += `${err.message}`
			}
			
			setSubmitError(errorMessage)
		} finally {
			setIsSubmitting(false)
		}
	}

	const feedbackTypes = [
		{ value: 'general', label: 'General Feedback', icon: '💬' },
		{ value: 'bug', label: 'Bug Report', icon: '🐛' },
		{ value: 'feature', label: 'Feature Request', icon: '✨' },
		{ value: 'improvement', label: 'Improvement Suggestion', icon: '🚀' },
		{ value: 'compliment', label: 'Compliment', icon: '👏' }
	]

	const ratingLabels = {
		1: 'Very Poor',
		2: 'Poor',
		3: 'Fair',
		4: 'Good',
		5: 'Excellent'
	}

	return (
		<>
			<Navbar />
			
			{/* Hero Section */}
			<div className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
				<div className="container mx-auto px-4 text-center">
					<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
						<div className="mb-6">
							<div className="inline-block p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 animate-float">
								<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
								</svg>
							</div>
							<h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
								We'd Love Your Feedback
							</h1>
							<p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
								Help us improve DeepFakeGuard by sharing your thoughts, reporting issues, or suggesting new features
							</p>
						</div>
					</div>
				</div>
			</div>

			{/* Feedback Form Section */}
			<div className="py-16 bg-white">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto">
						{submitSuccess ? (
							<div className="text-center py-12">
								<div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
									<svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
									</svg>
								</div>
								<h2 className="text-3xl font-bold text-gray-800 mb-4">Thank You!</h2>
								<p className="text-xl text-gray-600 mb-6">
									Your feedback has been submitted successfully. We appreciate your input!
								</p>
								<button
									onClick={() => setSubmitSuccess(false)}
									className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
								>
									Submit More Feedback
								</button>
							</div>
						) : (
							<form onSubmit={handleSubmit} className="space-y-8">
								{/* Feedback Type Selection */}
								<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
									<h3 className="text-xl font-semibold text-gray-800 mb-4">What type of feedback do you have?</h3>
									<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
										{feedbackTypes.map((type) => (
											<label
												key={type.value}
												className={`relative cursor-pointer p-4 rounded-xl border-2 transition-all duration-200 ${
													formData.feedbackType === type.value
														? 'border-blue-500 bg-blue-50'
														: 'border-gray-200 bg-gray-50 hover:border-gray-300'
												}`}
											>
												<input
													type="radio"
													name="feedbackType"
													value={type.value}
													checked={formData.feedbackType === type.value}
													onChange={handleInputChange}
													className="sr-only"
												/>
												<div className="text-center">
													<div className="text-2xl mb-2">{type.icon}</div>
													<div className="text-sm font-medium text-gray-700">{type.label}</div>
												</div>
											</label>
										))}
									</div>
								</div>

								{/* Rating Section */}
								<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '100ms' }}>
									<h3 className="text-xl font-semibold text-gray-800 mb-4">How would you rate your experience?</h3>
									<div className="flex items-center space-x-4">
										<div className="flex space-x-2">
											{[1, 2, 3, 4, 5].map((star) => (
												<button
													key={star}
													type="button"
													onClick={() => setFormData(prev => ({ ...prev, rating: star }))}
													className={`w-10 h-10 rounded-lg transition-all duration-200 ${
														star <= formData.rating
															? 'bg-yellow-400 text-white'
															: 'bg-gray-200 text-gray-400 hover:bg-gray-300'
													}`}
												>
													<svg className="w-6 h-6 mx-auto" fill="currentColor" viewBox="0 0 20 20">
														<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
													</svg>
												</button>
											))}
										</div>
										<span className="text-lg font-medium text-gray-700">
											{ratingLabels[formData.rating]}
										</span>
									</div>
								</div>

								{/* Contact Information */}
								<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '200ms' }}>
									<div className="flex items-center mb-4">
										<input
											type="checkbox"
											id="includeContact"
											name="includeContact"
											checked={formData.includeContact}
											onChange={handleInputChange}
											className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
										/>
										<label htmlFor="includeContact" className="ml-2 text-lg font-medium text-gray-700">
											Include contact information (optional)
										</label>
									</div>
									
									{formData.includeContact && (
										<div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-2">
													Name
												</label>
												<input
													type="text"
													name="name"
													value={formData.name}
													onChange={handleInputChange}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
													placeholder="Your name"
												/>
											</div>
											<div>
												<label className="block text-sm font-medium text-gray-700 mb-2">
													Email
												</label>
												<input
													type="email"
													name="email"
													value={formData.email}
													onChange={handleInputChange}
													className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
													placeholder="your.email@example.com"
												/>
											</div>
										</div>
									)}
								</div>

								{/* Subject and Message */}
								<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '300ms' }}>
									<div className="space-y-6">
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">
												Subject *
											</label>
											<input
												type="text"
												name="subject"
												value={formData.subject}
												onChange={handleInputChange}
												required
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
												placeholder="Brief summary of your feedback"
											/>
										</div>
										
										<div>
											<label className="block text-sm font-medium text-gray-700 mb-2">
												Message *
											</label>
											<textarea
												name="message"
												value={formData.message}
												onChange={handleInputChange}
												required
												rows={6}
												className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
												placeholder="Please provide detailed feedback, suggestions, or describe any issues you've encountered..."
											></textarea>
										</div>
									</div>
								</div>

								{/* Firebase Status */}
								<div className="mb-4">
									{firebaseStatus === 'checking' && (
										<div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
											<div className="flex items-center">
												<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
												Testing Firebase connection...
											</div>
										</div>
									)}
									{firebaseStatus === 'connected' && (
										<div className="bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
											<div className="flex items-center">
												<div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
												Firebase connected successfully
											</div>
										</div>
									)}
									{firebaseStatus === 'error' && (
										<div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
											<div className="flex items-center">
												<div className="w-2 h-2 bg-red-500 rounded-full mr-2"></div>
												Firebase connection failed. Please check console for details.
											</div>
										</div>
									)}
								</div>

								{/* Error Notice */}
								{submitError && (
									<div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
										{submitError}
									</div>
								)}

								{/* Submit Button */}
								<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '400ms' }}>
									<button
										type="submit"
										disabled={isSubmitting}
										className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
											isSubmitting
												? 'bg-gray-400 cursor-not-allowed'
												: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 shadow-lg'
										} text-white`}
									>
										{isSubmitting ? (
											<span className="flex items-center justify-center">
												<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
													<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
													<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
												</svg>
												Submitting...
											</span>
										) : (
											'Submit Feedback'
										)}
									</button>
								</div>
							</form>
						)}
					</div>
				</div>
			</div>

			{/* Additional Info Section */}
			<div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto text-center">
						<h2 className="text-3xl font-bold text-gray-800 mb-6">Other Ways to Connect</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
							<div className="p-6 bg-white rounded-xl border border-gray-200">
								<div className="text-4xl mb-4">📧</div>
								<h3 className="text-xl font-semibold text-gray-800 mb-2">Email Support</h3>
								<p className="text-gray-600 mb-4">
									For urgent issues or technical support
								</p>
								<a href="mailto:support@deepfakeguard.com" className="text-blue-600 hover:text-blue-700 font-medium">
									support@deepfakeguard.com
								</a>
							</div>
							
							<div className="p-6 bg-white rounded-xl border border-gray-200">
								<div className="text-4xl mb-4">📚</div>
								<h3 className="text-xl font-semibold text-gray-800 mb-2">Documentation</h3>
								<p className="text-gray-600 mb-4">
									Browse our comprehensive guides and tutorials
								</p>
								<a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
									View Documentation →
								</a>
							</div>
							
							<div className="p-6 bg-white rounded-xl border border-gray-200">
								<div className="text-4xl mb-4">💬</div>
								<h3 className="text-xl font-semibold text-gray-800 mb-2">Community</h3>
								<p className="text-gray-600 mb-4">
									Join discussions with other users
								</p>
								<a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
									Join Community →
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>

			<Footer />
		</>
	)
}

