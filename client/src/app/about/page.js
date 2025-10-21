'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
	const router = useRouter()
	const [isVisible, setIsVisible] = useState(false)
	
	useEffect(() => {
		setIsVisible(true)
	}, [])

	const handleGetStarted = () => {
		router.push('/upload')
	}

	const teamMembers = [
		{
			name: "AI Research Team",
			role: "Deep Learning & Computer Vision",
			description: "Experts in neural networks and image analysis",
			icon: "🧠"
		},
		{
			name: "Security Engineers",
			role: "Privacy & Data Protection",
			description: "Ensuring your data remains secure and private",
			icon: "🔒"
		},
		{
			name: "UX Designers",
			role: "User Experience & Interface",
			description: "Creating intuitive and beautiful user interfaces",
			icon: "🎨"
		},
		{
			name: "Full-Stack Developers",
			role: "Web Development & Infrastructure",
			description: "Building robust and scalable web applications",
			icon: "💻"
		}
	]

	const techStack = [
		{
			category: "Frontend",
			technologies: ["Next.js 14", "React 18", "Tailwind CSS", "Chart.js"],
			description: "Modern web technologies for responsive and interactive user interfaces"
		},
		{
			category: "Backend",
			technologies: ["Python", "Flask", "PyTorch", "OpenCV"],
			description: "Powerful AI processing with robust server infrastructure"
		},
		{
			category: "AI & ML",
			technologies: ["Deep Learning", "Computer Vision", "FaceNet", "GradCAM"],
			description: "State-of-the-art machine learning models for accurate detection"
		},
		{
			category: "Infrastructure",
			technologies: ["Firebase Auth", "Cloud Storage", "REST APIs", "Docker"],
			description: "Scalable and secure cloud-based infrastructure"
		}
	]

	return (
		<>
			<Navbar />
			
			{/* Hero Section (reduced height) */}
			<div className="py-16 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
				<div className="container mx-auto px-4 text-center">
					<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
						<div className="mb-6">
							<div className="inline-block p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 animate-float">
								<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
								</svg>
							</div>
							<h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-3">
								About DeepFakeGuard
							</h1>
							<p className="text-lg md:text-xl text-gray-600 mb-6 max-w-3xl mx-auto leading-relaxed">
								Protecting digital truth in an age of AI-generated deception
							</p>
							<button 
								onClick={handleGetStarted}
								className="btn-primary-gradient"
							>
								Try It Now
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Overview (What, Why, How, Tech) */}
			<div className="py-12 bg-white">
				<div className="container mx-auto px-4">
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
						<div className={`p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 ${isVisible ? 'animate-fade-in-up' : ''}`}>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">What is this?</h3>
							<p className="text-gray-600 text-sm">
								DeepFakeGuard is an AI-powered tool that analyzes images to determine whether they’re authentic or AI-manipulated (deepfakes).
							</p>
						</div>
						<div className={`p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '80ms' }}>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">Why it matters</h3>
							<p className="text-gray-600 text-sm">
								Deepfakes can spread misinformation, harm reputations, and enable fraud. We help users verify media quickly and confidently.
							</p>
						</div>
						<div className={`p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '160ms' }}>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">How it works (simple)</h3>
							<p className="text-gray-600 text-sm">
								Upload an image → our AI looks for subtle signs of editing and inconsistencies → you get a clear result with confidence.
							</p>
						</div>
						<div className={`p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white border border-gray-200 ${isVisible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: '240ms' }}>
							<h3 className="text-lg font-semibold text-gray-800 mb-2">Who built it & tech</h3>
							<p className="text-gray-600 text-sm mb-2">
								Built by a small team focused on AI safety and usable security.
							</p>
							<ul className="text-gray-700 text-sm list-disc pl-5 space-y-1">
								<li>Frontend: Next.js, React, Tailwind, Chart.js</li>
								<li>Backend: Python, Flask</li>
								<li>AI: PyTorch, FaceNet, GradCAM</li>
								<li>Auth: Firebase Google OAuth</li>
							</ul>
						</div>
					</div>
				</div>
			</div>

			{/* What We Do Section */}
			<div className="py-20 bg-white">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto">
						<div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
							<h2 className="text-4xl font-bold text-gray-800 mb-6">What We Do</h2>
							<p className="text-xl text-gray-600 leading-relaxed">
								DeepFakeGuard is an advanced AI-powered platform that detects and identifies manipulated images and videos created using artificial intelligence. We're on a mission to restore trust in digital media and protect users from deception.
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
							<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
								<div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 h-full">
									<div className="text-4xl mb-4">🎯</div>
									<h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
									<p className="text-gray-600 leading-relaxed">
										To provide accessible, accurate, and reliable deepfake detection technology that empowers individuals and organizations to distinguish between authentic and manipulated content.
									</p>
								</div>
							</div>

							<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '400ms' }}>
								<div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 h-full">
									<div className="text-4xl mb-4">🌟</div>
									<h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
									<p className="text-gray-600 leading-relaxed">
										A world where digital media can be trusted, where truth prevails over deception, and where technology serves as a force for good rather than manipulation.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Why It Matters Section */}
			<div className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
				<div className="container mx-auto px-4">
					<div className="max-w-6xl mx-auto">
						<div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
							<h2 className="text-4xl font-bold text-gray-800 mb-6">Why Deepfake Detection Matters</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								In today's digital world, the ability to distinguish between real and fake content is more critical than ever
							</p>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
							{[
								{
									icon: "📰",
									title: "Fake News Prevention",
									description: "Stop the spread of misinformation and protect the integrity of news and media"
								},
								{
									icon: "🏛️",
									title: "Democracy Protection",
									description: "Safeguard elections and political processes from manipulation and fraud"
								},
								{
									icon: "💼",
									title: "Business Security",
									description: "Protect companies from fraud, impersonation, and reputational damage"
								},
								{
									icon: "👥",
									title: "Personal Safety",
									description: "Prevent identity theft, harassment, and personal reputation attacks"
								},
								{
									icon: "🎓",
									title: "Educational Integrity",
									description: "Maintain academic honesty and prevent cheating in educational institutions"
								},
								{
									icon: "🔬",
									title: "Scientific Trust",
									description: "Ensure research and scientific publications maintain credibility and authenticity"
								}
							].map((item, index) => (
								<div 
									key={index}
									className={`text-center p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 ${
										isVisible ? 'opacity-100' : 'opacity-0'
									}`}
									style={{ transitionDelay: `${index * 100}ms` }}
								>
									<div className="text-4xl mb-4">{item.icon}</div>
									<h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
									<p className="text-gray-600 leading-relaxed">{item.description}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* How It Works Section */}
			<div className="py-20 bg-white">
				<div className="container mx-auto px-4">
					<div className="max-w-4xl mx-auto">
						<div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
							<h2 className="text-4xl font-bold text-gray-800 mb-6">How It Works (Simplified)</h2>
							<p className="text-xl text-gray-600 max-w-3xl mx-auto">
								Our technology works like a digital detective, analyzing images to spot signs of manipulation
							</p>
						</div>

						<div className="space-y-8">
							{[
								{
									step: "1",
									title: "Image Analysis",
									description: "When you upload an image, our AI examines every pixel, looking for patterns that humans can't see. It's like having a super-powered magnifying glass that can spot the tiniest inconsistencies.",
									icon: "🔍"
								},
								{
									step: "2",
									title: "Pattern Recognition",
									description: "Our system has been trained on millions of real and fake images, so it knows what authentic photos look like. It compares your image against this knowledge base to identify any suspicious patterns.",
									icon: "🧠"
								},
								{
									step: "3",
									title: "Deepfake Detection",
									description: "Using advanced algorithms, we detect common signs of AI manipulation: unnatural facial features, inconsistent lighting, artifacts around edges, and other telltale signs that reveal digital tampering.",
									icon: "🎯"
								},
								{
									step: "4",
									title: "Results & Confidence",
									description: "You get a clear, easy-to-understand result showing whether the image is likely real or fake, along with a confidence score that tells you how certain our system is about the detection.",
									icon: "📊"
								}
							].map((item, index) => (
								<div 
									key={index}
									className={`flex items-start space-x-6 p-6 rounded-xl bg-gradient-to-r from-gray-50 to-blue-50 border border-blue-100 transition-all duration-700 ${
										isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
									}`}
									style={{ transitionDelay: `${index * 200}ms` }}
								>
									<div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
										{item.step}
									</div>
									<div className="flex-1">
										<div className="flex items-center mb-3">
											<span className="text-3xl mr-3">{item.icon}</span>
											<h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
										</div>
										<p className="text-gray-600 leading-relaxed">{item.description}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>

			{/* Team Section */}
			<div className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
				<div className="container mx-auto px-4">
					<div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h2 className="text-4xl font-bold text-gray-800 mb-6">Our Team</h2>
						<p className="text-xl text-gray-600 max-w-3xl mx-auto">
							We're a diverse team of experts passionate about protecting digital truth
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{teamMembers.map((member, index) => (
							<div 
								key={index}
								className={`text-center p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 ${
									isVisible ? 'opacity-100' : 'opacity-0'
								}`}
								style={{ transitionDelay: `${index * 150}ms` }}
							>
								<div className="text-4xl mb-4">{member.icon}</div>
								<h3 className="text-lg font-semibold text-gray-800 mb-2">{member.name}</h3>
								<p className="text-blue-600 font-medium mb-2">{member.role}</p>
								<p className="text-gray-600 text-sm">{member.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Technology Stack Section */}
			<div className="py-20 bg-white">
				<div className="container mx-auto px-4">
					<div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h2 className="text-4xl font-bold text-gray-800 mb-6">Our Technology Stack</h2>
						<p className="text-xl text-gray-600 max-w-3xl mx-auto">
							Built with cutting-edge technologies to deliver the best possible user experience
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{techStack.map((tech, index) => (
							<div 
								key={index}
								className={`p-6 rounded-xl bg-gradient-to-br from-gray-50 to-blue-50 border border-blue-100 transition-all duration-700 ${
									isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
								}`}
								style={{ transitionDelay: `${index * 200}ms` }}
							>
								<h3 className="text-2xl font-bold text-gray-800 mb-4">{tech.category}</h3>
								<div className="flex flex-wrap gap-2 mb-4">
									{tech.technologies.map((item, techIndex) => (
										<span 
											key={techIndex}
											className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
										>
											{item}
										</span>
									))}
								</div>
								<p className="text-gray-600">{tech.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* CTA Section */}
			<div className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
				<div className="container mx-auto px-4 text-center">
					<h2 className="text-4xl font-bold text-white mb-6">Ready to Experience the Future?</h2>
					<p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
						Join thousands of users who trust DeepFakeGuard to protect them from digital deception
					</p>
					<button 
						onClick={handleGetStarted}
						className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
					>
						Start Detecting Deepfakes
					</button>
				</div>
			</div>

			<Footer />
		</>
	)
}
