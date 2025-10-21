'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { db, auth } from '../../lib/firebaseConfig'
import { collection, doc, getDoc, getDocs, increment, onSnapshot, query, serverTimestamp, setDoc, Timestamp, where } from 'firebase/firestore'

export default function AdminDashboard() {
	const router = useRouter()
	const [isVisible, setIsVisible] = useState(false)
	const [activeTab, setActiveTab] = useState('overview')
	const [isLoading, setIsLoading] = useState(true)
	const [stats, setStats] = useState({
		totalVisitors: 0,
		todayVisitors: 0,
		totalAnalyses: 0,
		todayAnalyses: 0,
		uniqueUsers: 0,
		adminLogins: 0
	})
	const [feedback, setFeedback] = useState([])
	const [isFeedbackLoading, setIsFeedbackLoading] = useState(true)

	// Dedupe visit: 1 visit per user per day
	const logVisitIfNeeded = async () => {
		try {
			const user = auth.currentUser
			const today = new Date()
			const yyyy = today.getFullYear()
			const mm = String(today.getMonth() + 1).padStart(2, '0')
			const dd = String(today.getDate()).padStart(2, '0')
			const dayKey = `${yyyy}-${mm}-${dd}`
			const uid = user?.uid || 'anon'

			// visits/day/{dayKey}/users/{uid}
			const userVisitRef = doc(db, 'visits', dayKey, 'users', uid)
			const userVisitSnap = await getDoc(userVisitRef)
			if (!userVisitSnap.exists()) {
				await setDoc(userVisitRef, { visitedAt: serverTimestamp() })
			}
		} catch (_) {}
	}

	useEffect(() => {
		// Require admin session
		const adminSession = localStorage.getItem('adminSession')
		if (!adminSession) {
			router.push('/login')
			return
		}

		setIsVisible(true)

		// Live feedback listener with better error handling
		const feedbackQ = query(collection(db, 'feedback'))
		const unsubFeedback = onSnapshot(feedbackQ, (snap) => {
			const items = []
			snap.forEach((d) => {
				const data = d.data()
				items.push({
					id: d.id,
					user: data.user || 'anonymous',
					name: data.name || null,
					email: data.email || null,
					type: data.type || 'general',
					rating: data.rating || 0,
					subject: data.subject || '',
					message: data.message || '',
					date: data.createdAt?.toDate?.().toISOString().slice(0, 10) || '',
					time: data.createdAt?.toDate?.().toLocaleTimeString() || '',
					status: data.status || 'pending'
				})
			})
			// Sort newest first by timestamp
			items.sort((a, b) => {
				const dateA = new Date(a.date + ' ' + a.time)
				const dateB = new Date(b.date + ' ' + b.time)
				return dateB - dateA
			})
			setFeedback(items)
			setIsFeedbackLoading(false)
		}, (error) => {
			console.error('Error fetching feedback:', error)
			setIsFeedbackLoading(false)
		})

		// Stats (aggregate from visits, analyses, users collections)
		const loadStats = async () => {
			try {
				// Unique users = count of distinct user docs (users collection)
				const usersSnap = await getDocs(collection(db, 'users'))
				const uniqueUsers = usersSnap.size

				// Total visitors = total number of unique day-user entries
				const visitsColl = collection(db, 'visits')
				const visitsDaysSnap = await getDocs(visitsColl)
				let totalVisitors = 0
				let todayVisitors = 0
				const today = new Date()
				const yyyy = today.getFullYear()
				const mm = String(today.getMonth() + 1).padStart(2, '0')
				const dd = String(today.getDate()).padStart(2, '0')
				const dayKey = `${yyyy}-${mm}-${dd}`

				for (const dayDoc of visitsDaysSnap.docs) {
					const usersSub = collection(db, 'visits', dayDoc.id, 'users')
					const subSnap = await getDocs(usersSub)
					totalVisitors += subSnap.size
					if (dayDoc.id === dayKey) {
						todayVisitors = subSnap.size
					}
				}

				// Analyses totals from analyses/day structure
				let totalAnalyses = 0
				let todayAnalyses = 0
				const analysesDaysSnap = await getDocs(collection(db, 'analyses'))
				for (const dayDoc of analysesDaysSnap.docs) {
					const listSnap = await getDocs(collection(db, 'analyses', dayDoc.id, 'items'))
					totalAnalyses += listSnap.size
					if (dayDoc.id === dayKey) {
						todayAnalyses = listSnap.size
					}
				}

				setStats({ totalVisitors, todayVisitors, totalAnalyses, todayAnalyses, uniqueUsers, adminLogins: 0 })
			} catch (e) {
				setStats((s) => ({ ...s }))
			}
		}

		loadStats()
		logVisitIfNeeded()
		setIsLoading(false)

		return () => {
			unsubFeedback()
		}
	}, [router])

	const handleLogout = () => {
		localStorage.removeItem('adminSession')
		router.push('/login')
	}

	const handleFeedbackStatusChange = async (id, newStatus) => {
		try {
			await setDoc(doc(db, 'feedback', id), { status: newStatus }, { merge: true })
		} catch (_) {}
	}

	const getStatusColor = (status) => {
		switch (status) {
			case 'resolved': return 'bg-green-100 text-green-800'
			case 'pending': return 'bg-yellow-100 text-yellow-800'
			case 'urgent': return 'bg-red-100 text-red-800'
			default: return 'bg-gray-100 text-gray-800'
		}
	}

	const getRatingStars = (rating) => {
		return '⭐'.repeat(rating) + '☆'.repeat(5 - rating)
	}

	if (isLoading) {
		return (
			<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
				<div className="text-center">
					<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-gray-600">Loading admin dashboard...</p>
				</div>
			</div>
		)
	}

	return (
		<>
			<Navbar />
			<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
				<div className="container mx-auto px-4">
					{/* Header */}
					<div className={`text-center mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-4">
							👑 Admin Dashboard
						</h1>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto">
							Monitor platform statistics, user feedback, and system performance
						</p>
					</div>

					{/* Admin Controls */}
					<div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
						<div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
							<div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
								<div className="flex items-center space-x-4">
									<div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center">
										<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
										</svg>
									</div>
									<div>
										<h3 className="text-lg font-bold text-gray-800">Admin Panel</h3>
										<p className="text-sm text-gray-600">Welcome back, Administrator</p>
									</div>
								</div>
								<button
									onClick={handleLogout}
									className="px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors duration-200 shadow-lg"
								>
									🚪 Logout
								</button>
							</div>
						</div>
					</div>

					{/* Navigation Tabs */}
					<div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
						<div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-2 border border-white/20">
							<div className="flex space-x-2">
								{[
									{ id: 'overview', label: '📊 Overview', icon: '📊' },
									{ id: 'feedback', label: '💬 Feedback', icon: '💬' },
									{ id: 'analytics', label: '📈 Analytics', icon: '📈' },
									{ id: 'settings', label: '⚙️ Settings', icon: '⚙️' }
								].map((tab) => (
									<button
										key={tab.id}
										onClick={() => setActiveTab(tab.id)}
										className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${
											activeTab === tab.id
												? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
												: 'text-gray-700 hover:bg-gray-100'
										}`}
									>
										{tab.label}
									</button>
								))}
							</div>
						</div>
					</div>

					{/* Content Area */}
					<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
						{activeTab === 'overview' && (
							<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
								{[
									{ label: 'Total Visitors', value: stats.totalVisitors, icon: '👥', color: 'from-blue-500 to-blue-600' },
									{ label: 'Today\'s Visitors', value: stats.todayVisitors, icon: '📅', color: 'from-green-500 to-green-600' },
									{ label: 'Total Analyses', value: stats.totalAnalyses, icon: '🔍', color: 'from-purple-500 to-purple-600' },
									{ label: 'Unique Users', value: stats.uniqueUsers, icon: '👤', color: 'from-orange-500 to-orange-600' }
								].map((stat, index) => (
									<div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
										<div className="flex items-center justify-between">
											<div>
												<p className="text-sm font-medium text-gray-600">{stat.label}</p>
												<p className="text-3xl font-bold text-gray-900">{stat.value.toLocaleString()}</p>
											</div>
											<div className={`w-16 h-16 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center text-2xl`}>
												{stat.icon}
											</div>
										</div>
									</div>
								))}
							</div>
						)}

						{activeTab === 'feedback' && (
							<div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
								<div className="flex justify-between items-center mb-6">
									<div className="flex items-center space-x-3">
										<h3 className="text-2xl font-bold text-gray-800">User Feedback</h3>
										{isFeedbackLoading && (
											<div className="flex items-center space-x-2 text-blue-600">
												<div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
												<span className="text-sm">Loading...</span>
											</div>
										)}
										{!isFeedbackLoading && (
											<div className="flex items-center space-x-2 text-green-600">
												<div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
												<span className="text-sm">Live</span>
											</div>
										)}
									</div>
									<div className="text-sm text-gray-600">
										Total: {feedback.length} feedback entries
									</div>
								</div>
								
								<div className="space-y-4">
									{feedback.length === 0 ? (
										<div className="text-center py-12">
											<div className="text-6xl mb-4">📝</div>
											<h3 className="text-xl font-semibold text-gray-600 mb-2">No feedback yet</h3>
											<p className="text-gray-500">Feedback from users will appear here in real-time</p>
										</div>
									) : (
										feedback.map((item) => (
											<div key={item.id} className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-md transition-shadow duration-200">
												<div className="flex justify-between items-start mb-4">
													<div className="flex-1">
														<div className="flex items-center space-x-3 mb-2">
															<h4 className="font-semibold text-gray-800">{item.user}</h4>
															<span className={`px-2 py-1 rounded-full text-xs font-medium ${
																item.type === 'bug' ? 'bg-red-100 text-red-800' :
																item.type === 'feature' ? 'bg-blue-100 text-blue-800' :
																item.type === 'improvement' ? 'bg-green-100 text-green-800' :
																item.type === 'compliment' ? 'bg-yellow-100 text-yellow-800' :
																'bg-gray-100 text-gray-800'
															}`}>
																{item.type.charAt(0).toUpperCase() + item.type.slice(1)}
															</span>
														</div>
														<p className="text-sm text-gray-600">{item.date} at {item.time}</p>
														{item.name && <p className="text-sm text-gray-500">Name: {item.name}</p>}
														{item.email && <p className="text-sm text-gray-500">Email: {item.email}</p>}
													</div>
													<div className="flex items-center space-x-3">
														<div className="text-lg">{getRatingStars(item.rating)}</div>
														<select
															value={item.status}
															onChange={(e) => handleFeedbackStatusChange(item.id, e.target.value)}
															className={`px-3 py-1 rounded-lg text-sm font-medium border-0 ${getStatusColor(item.status)}`}
														>
															<option value="pending">Pending</option>
															<option value="resolved">Resolved</option>
															<option value="urgent">Urgent</option>
														</select>
													</div>
												</div>
												<div className="mb-3">
													<h5 className="font-medium text-gray-800 mb-1">Subject:</h5>
													<p className="text-gray-700 font-medium">{item.subject}</p>
												</div>
												<div>
													<h5 className="font-medium text-gray-800 mb-1">Message:</h5>
													<p className="text-gray-700">{item.message}</p>
												</div>
											</div>
										))
									)}
								</div>
							</div>
						)}

						{activeTab === 'analytics' && (
							<div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
								<h3 className="text-2xl font-bold text-gray-800 mb-6">Analytics & Insights</h3>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
										<h4 className="text-lg font-semibold text-gray-800 mb-4">📈 Growth Trends</h4>
										<div className="space-y-3">
											<div className="flex justify-between">
												<span className="text-gray-600">Weekly Growth</span>
												<span className="font-semibold text-green-600">+12.5%</span>
											</div>
											<div className="flex justify-between">
												<span className="text-gray-600">Monthly Growth</span>
												<span className="font-semibold text-green-600">+28.3%</span>
											</div>
											<div className="flex justify-between">
												<span className="text-gray-600">User Retention</span>
												<span className="font-semibold text-blue-600">76.2%</span>
											</div>
										</div>
									</div>
									<div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6">
										<h4 className="text-lg font-semibold text-gray-800 mb-4">🎯 Performance Metrics</h4>
										<div className="space-y-3">
											<div className="flex justify-between">
												<span className="text-gray-600">Avg. Response Time</span>
												<span className="font-semibold text-blue-600">2.3s</span>
											</div>
											<div className="flex justify-between">
												<span className="text-gray-600">Success Rate</span>
												<span className="font-semibold text-green-600">94.7%</span>
											</div>
											<div className="flex justify-between">
												<span className="text-gray-600">Error Rate</span>
												<span className="font-semibold text-red-600">0.8%</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						)}

						{activeTab === 'settings' && (
							<div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
								<h3 className="text-2xl font-bold text-gray-800 mb-6">System Settings</h3>
								<div className="space-y-6">
									<div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
										<div>
											<h4 className="font-semibold text-gray-800">Maintenance Mode</h4>
											<p className="text-sm text-gray-600">Temporarily disable user access</p>
										</div>
										<label className="relative inline-flex items-center cursor-pointer">
											<input type="checkbox" className="sr-only peer" />
											<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
										</label>
									</div>
									<div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
										<div>
											<h4 className="font-semibold text-gray-800">Debug Logging</h4>
											<p className="text-sm text-gray-600">Enable detailed system logs</p>
										</div>
										<label className="relative inline-flex items-center cursor-pointer">
											<input type="checkbox" className="sr-only peer" defaultChecked />
											<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
										</label>
									</div>
									<div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
										<div>
											<h4 className="font-semibold text-gray-800">Auto Updates</h4>
											<p className="text-sm text-gray-600">Automatically update system components</p>
										</div>
										<label className="relative inline-flex items-center cursor-pointer">
											<input type="checkbox" className="sr-only peer" />
											<div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
										</label>
									</div>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
			<Footer />
		</>
	)
}
