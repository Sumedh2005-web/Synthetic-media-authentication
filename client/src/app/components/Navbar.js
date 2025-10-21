'use client'

import { getAuth, signOut, signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider } from 'firebase/auth'
import { db } from '../../lib/firebaseConfig'
import { doc, setDoc, serverTimestamp, getDoc } from 'firebase/firestore'
import { useRouter, usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Navbar() {
	const [user, setUser] = useState(null)
	const [isDark, setIsDark] = useState(false)
	const [isMenuOpen, setIsMenuOpen] = useState(false)
	const router = useRouter()
	const pathname = usePathname()

	useEffect(() => {
		const authInstance = getAuth()
		authInstance.onAuthStateChanged((user) => {
			setUser(user)
		})

		// Handle redirect result (in case popup was blocked)
		;(async () => {
			try {
				await getRedirectResult(authInstance)
			} catch (_) {}
		})()

		// Initialize theme from localStorage
		try {
			const saved = localStorage.getItem('theme')
			if (saved === 'dark') {
				setIsDark(true)
				document.documentElement.classList.add('dark')
			}
		} catch (_) {}

		// Log unique visit per day
		;(async () => {
			try {
				const currentUser = authInstance.currentUser
				const today = new Date()
				const yyyy = today.getFullYear()
				const mm = String(today.getMonth() + 1).padStart(2, '0')
				const dd = String(today.getDate()).padStart(2, '0')
				const dayKey = `${yyyy}-${mm}-${dd}`
				const uid = currentUser?.uid || 'anon'
				const userVisitRef = doc(db, 'visits', dayKey, 'users', uid)
				const snap = await getDoc(userVisitRef)
				if (!snap.exists()) {
					await setDoc(userVisitRef, { visitedAt: serverTimestamp(), userEmail: currentUser?.email || null })
				}
			} catch (_) {}
		})()
	}, [])

	const toggleTheme = () => {
		const next = !isDark
		setIsDark(next)
		if (next) {
			document.documentElement.classList.add('dark')
			localStorage.setItem('theme', 'dark')
		} else {
			document.documentElement.classList.remove('dark')
			localStorage.setItem('theme', 'light')
		}
	}

	const handleSignIn = async () => {
		try {
			const authInstance = getAuth()
			await signInWithPopup(authInstance, new GoogleAuthProvider())
		} catch (error) {
			// Fallback to redirect for popup issues or configuration constraints
			if (
				error?.code === 'auth/popup-blocked' ||
				error?.code === 'auth/popup-closed-by-user' ||
				error?.code === 'auth/unauthorized-domain'
			) {
				try {
					const authInstance = getAuth()
					await signInWithRedirect(authInstance, new GoogleAuthProvider())
					return
				} catch (e) {
					console.error('Redirect sign-in failed:', e)
				}
			}
			console.error('Error signing in: ', error)
		}
	}

	const handleSignOut = async () => {
		const authInstance = getAuth()
		await signOut(authInstance)
		setUser(null)
		router.push('/login')
	}

	const navigation = [
		{ name: 'Home', href: '/', current: pathname === '/' },
		{ name: 'Detect', href: '/upload', current: pathname === '/upload' },
		{ name: 'About', href: '/about', current: pathname === '/about' },
		{ name: 'Feedback', href: '/feedback', current: pathname === '/feedback' }
	]

	// Check if user is admin
	const isAdmin = localStorage.getItem('adminSession') === 'true'

	return (
		<nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-lg">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between items-center h-24">
					{/* Logo and Brand */}
					<div className="flex items-center">
						<div 
							className="flex items-center cursor-pointer"
							onClick={() => router.push('/')}
						>
							<div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-5">
								<svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
								</svg>
							</div>
							<span className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent tracking-tight">
								DeepFakeGuard
							</span>
						</div>
					</div>

					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center space-x-8">
						{navigation.map((item) => (
							<a
								key={item.name}
								href={item.href}
								className={`px-5 py-3 rounded-lg text-base font-semibold transition-all duration-200 ${
									item.current
										? 'text-blue-700 bg-blue-100 shadow-md'
										: 'text-gray-700 hover:text-blue-700 hover:bg-blue-50 hover:shadow-sm'
								}`}
							>
								{item.name}
							</a>
						))}
					</div>

					{/* User Menu */}
					<div className="flex items-center space-x-4">
						{user ? (
							<div className="flex items-center space-x-3">
								{/* User Profile */}
								<div className="flex items-center space-x-3">
									<div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
										<span className="text-white text-sm font-bold">
											{user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
										</span>
									</div>
									<span className="hidden sm:block text-base font-semibold text-gray-800">
										{user.displayName || 'User'}
									</span>
								</div>

								{/* Admin Button */}
								<a
									href="/admin"
									className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
								>
									Admin
								</a>
								
								{/* Sign Out Button */}
								<button
									onClick={handleSignOut}
									className="px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
								>
									Sign Out
								</button>
								<button
									onClick={toggleTheme}
									title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
									className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-800"
								>
									{isDark ? '🌙' : '☀️'}
								</button>
							</div>
						) : (
							<>
								{/* Admin Button */}
								<a
									href="/admin"
									className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
								>
									Admin
								</a>
								
								<button
									onClick={handleSignIn}
									className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-base rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
								>
									Sign In
								</button>
								<button
									onClick={toggleTheme}
									title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
									className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-800"
								>
									{isDark ? '🌙' : '☀️'}
								</button>
							</>
						)}

						{/* Mobile menu button */}
						<button
							onClick={() => setIsMenuOpen(!isMenuOpen)}
							className="md:hidden p-4 rounded-xl text-gray-700 hover:text-blue-700 hover:bg-blue-50 transition-all duration-200"
						>
							<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
							</svg>
						</button>
					</div>
				</div>
			</div>

			{/* Mobile Navigation Menu */}
			{isMenuOpen && (
				<div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-lg">
					<div className="px-4 pt-4 pb-6 space-y-2">
						{navigation.map((item) => (
							<a
								key={item.name}
								href={item.href}
								className={`block px-4 py-3 rounded-lg text-base font-semibold ${
									item.current
										? 'text-blue-700 bg-blue-100 shadow-md'
										: 'text-gray-700 hover:text-blue-700 hover:bg-blue-50 hover:shadow-sm'
								}`}
							>
								{item.name}
							</a>
						))}
						{/* Admin link for mobile */}
						<a
							href="/admin"
							className="block px-4 py-3 rounded-lg text-base font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 text-white"
						>
							Admin
						</a>
					</div>
				</div>
			)}
		</nav>
	)
}
