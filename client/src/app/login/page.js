'use client'

import { getAuth, signInWithPopup, GoogleAuthProvider, signInWithRedirect, getRedirectResult } from 'firebase/auth'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Login() {
	const router = useRouter()
	const [isVisible, setIsVisible] = useState(false)
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState('')
	const [adminCredentials, setAdminCredentials] = useState({ email: '', password: '' })

	useEffect(() => {
		setIsVisible(true)
		// Check if user is already signed in
		let unsubscribe = () => {}
		try {
			const authInstance = getAuth()
			unsubscribe = authInstance.onAuthStateChanged((user) => {
			if (user) {
				console.log('User already signed in:', user.email)
				// Check if admin and redirect accordingly
				if (user.email === 'admin@deepfakeguard.com') {
					router.push('/admin')
				} else {
					router.push('/upload')
				}
			}
		})
		} catch (e) {
			console.error('Auth init error:', e)
		}

		return () => unsubscribe()
	}, [router])

	// Handle redirect result once on mount
	useEffect(() => {
		;(async () => {
			try {
				const authInstance = getAuth()
				const result = await getRedirectResult(authInstance)
				if (result?.user) {
					router.push('/upload')
				}
			} catch (e) {
				// Surface common configuration errors
				if (e?.code === 'auth/unauthorized-domain') {
					setError('This domain is not authorized in Firebase Authentication settings.')
				}
			}
		})()
	}, [router])

	const handleGoogleLogin = async () => {
		try {
			setError('')
			setIsLoading(true)
			console.log('Attempting Google sign-in...')
			
			// Ensure provider is properly configured
			const googleProvider = new GoogleAuthProvider()
			googleProvider.setCustomParameters({
				prompt: 'select_account'
			})
			
			const authInstance = getAuth()
			const result = await signInWithPopup(authInstance, googleProvider)
			console.log('Sign-in successful:', result.user.email)
			// Redirect to upload page
			router.push('/upload')
		} catch (error) {
			console.error('Error signing in with Google:', error)
			setIsLoading(false)
			
			// Handle specific error cases
			switch (error.code) {
				case 'auth/popup-closed-by-user':
					setError('Sign-in was cancelled. Please try again.')
					break
				case 'auth/popup-blocked':
					setError('Pop-up was blocked. Falling back to redirect...')
					try {
						const authInstance = getAuth()
						await signInWithRedirect(authInstance, new GoogleAuthProvider())
						return
					} catch (e) {
						setError('Redirect sign-in also failed. Check browser settings and Firebase domain allowlist.')
					}
					break
				case 'auth/unauthorized-domain':
					setError('This domain is not authorized. Add localhost (and 127.0.0.1) in Firebase Authentication → Settings → Authorized domains.')
					break
				case 'auth/network-request-failed':
					setError('Network error. Please check your internet connection and try again.')
					break
				default:
					setError(`Sign-in failed: ${error.message}`)
			}
		}
	}

	const handleAdminLogin = async (e) => {
		e.preventDefault()
		try {
			setError('')
			setIsLoading(true)
			
			// Simple admin authentication (in production, use proper auth)
			if (adminCredentials.email === 'admin@deepfakeguard.com' && adminCredentials.password === 'admin123') {
				// Create a mock admin user session
				localStorage.setItem('adminSession', 'true')
				router.push('/admin')
			} else {
				setError('Invalid admin credentials')
			}
		} catch (error) {
			setError('Admin login failed')
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<>
			<Navbar />
			<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
				<div className="container mx-auto px-4">
					{/* Header */}
					<div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
							🔐 Welcome to DeepFakeGuard
						</h1>
						<p className="text-xl text-gray-600 max-w-3xl mx-auto">
							Choose your login method to access our advanced deepfake detection platform
						</p>
					</div>

					{/* Login Options Grid */}
					<div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
						{/* User Login Section */}
						<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
							<div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/20 h-full">
								{/* User Login Header */}
								<div className="text-center mb-8">
									<div className="mx-auto w-24 h-24 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-6">
										<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
										</svg>
									</div>
									<h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
										👤 User Access
									</h2>
									<p className="text-gray-600">
										Sign in to access advanced deepfake detection tools
									</p>
								</div>

								{/* Error Message */}
								{error && (
									<div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
										<div className="flex">
											<div className="flex-shrink-0">
												<svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
													<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
												</svg>
											</div>
											<div className="ml-3">
												<p className="text-sm text-red-800">{error}</p>
											</div>
										</div>
									</div>
								)}

								{/* Google Sign In Button */}
								<button
									onClick={handleGoogleLogin}
									disabled={isLoading}
									className={`w-full flex items-center justify-center px-8 py-5 border-2 border-gray-300 rounded-2xl text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-4 focus:ring-blue-500/20 transition-all duration-200 transform hover:scale-105 hover:shadow-xl ${
										isLoading ? 'opacity-50 cursor-not-allowed' : ''
									}`}
								>
									{isLoading ? (
										<div className="flex items-center">
											<svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Signing in...
										</div>
									) : (
										<>
											<svg className="w-6 h-6 mr-3" viewBox="0 0 24 24">
												<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
												<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
												<path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
												<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
											</svg>
											<span className="text-lg font-semibold">Sign in with Google</span>
										</>
									)}
								</button>

								{/* User Features */}
								<div className="mt-8 space-y-3">
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										Advanced AI-powered deepfake detection
									</div>
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										Real-time image analysis
									</div>
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										Detailed confidence scores
									</div>
								</div>
							</div>
						</div>

						{/* Admin Login Section */}
						<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
							<div className="bg-gradient-to-br from-purple-50 to-indigo-50 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-purple-200/50 h-full relative overflow-hidden">
								{/* Admin Background Pattern */}
								<div className="absolute inset-0 opacity-5">
									<div className="absolute top-0 right-0 w-32 h-32 bg-purple-600 rounded-full -translate-y-16 translate-x-16"></div>
									<div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-600 rounded-full translate-y-12 -translate-x-12"></div>
								</div>

								{/* Admin Login Header */}
								<div className="text-center mb-8 relative z-10">
									<div className="mx-auto w-24 h-24 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full flex items-center justify-center mb-6 shadow-xl">
										<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
										</svg>
									</div>
									<h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-3">
										👑 Admin Portal
									</h2>
									<p className="text-gray-600">
										Access administrative controls and analytics
									</p>
								</div>

								{/* Admin Login Form */}
								<form onSubmit={handleAdminLogin} className="space-y-6 relative z-10">
									<div>
										<label className="block text-sm font-semibold text-gray-700 mb-3">Admin Email</label>
										<input
											type="email"
											value={adminCredentials.email}
											onChange={(e) => setAdminCredentials({...adminCredentials, email: e.target.value})}
											className="w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 bg-white/80"
											placeholder="admin@deepfakeguard.com"
											required
										/>
									</div>
									<div>
										<label className="block text-sm font-semibold text-gray-700 mb-3">Admin Password</label>
										<input
											type="password"
											value={adminCredentials.password}
											onChange={(e) => setAdminCredentials({...adminCredentials, password: e.target.value})}
											className="w-full px-6 py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 bg-white/80"
											placeholder="Enter password"
											required
										/>
									</div>
									<button
										type="submit"
										disabled={isLoading}
										className={`w-full px-8 py-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg rounded-2xl hover:from-purple-700 hover:to-indigo-700 transform hover:scale-105 transition-all duration-200 shadow-xl hover:shadow-2xl ${
											isLoading ? 'opacity-50 cursor-not-allowed' : ''
										}`}
									>
										{isLoading ? (
											<div className="flex items-center justify-center">
												<svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
													<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
													<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
												</svg>
												Signing in...
											</div>
										) : (
											'🚪 Admin Sign In'
										)}
									</button>
									
									{/* Admin Demo Credentials */}
									<div className="text-sm text-gray-600 bg-white/60 p-4 rounded-xl border border-purple-200">
										<strong className="text-purple-700">Demo Credentials:</strong><br/>
										Email: <code className="bg-purple-100 px-2 py-1 rounded">admin@deepfakeguard.com</code><br/>
										Password: <code className="bg-purple-100 px-2 py-1 rounded">admin123</code>
									</div>
								</form>

								{/* Admin Features */}
								<div className="mt-8 space-y-3 relative z-10">
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										Platform analytics & visitor statistics
									</div>
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										User feedback management
									</div>
									<div className="flex items-center text-gray-600">
										<svg className="w-5 h-5 mr-3 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
										</svg>
										System settings & maintenance
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Additional Info */}
					<div className={`text-center mt-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '600ms' }}>
						<p className="text-sm text-gray-500 mb-6">
							By signing in, you agree to our Terms of Service and Privacy Policy
						</p>
						
						{/* Features Preview */}
						<div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
							{[
								{ icon: "🔒", label: "Secure", desc: "Enterprise-grade security" },
								{ icon: "⚡", label: "Fast", desc: "Lightning-fast processing" },
								{ icon: "🛡️", label: "Private", desc: "Your data stays private" }
							].map((feature, index) => (
								<div key={index} className="text-center">
									<div className="text-3xl mb-2">{feature.icon}</div>
									<div className="text-sm font-semibold text-gray-700">{feature.label}</div>
									<div className="text-xs text-gray-500">{feature.desc}</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
			<Footer />
		</>
	)
}
