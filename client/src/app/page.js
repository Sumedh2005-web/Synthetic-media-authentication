'use client'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import StatsCard from './components/StatsCard'

export default function Home() {
	const router = useRouter()
	const [isVisible, setIsVisible] = useState(false)
	
	useEffect(() => {
		setIsVisible(true)
	}, [])

	const handleGetStarted = () => {
		router.push('/upload')
	}

	const features = [
		{
			icon: "🔍",
			title: "Advanced AI Detection",
			description: "Powered by state-of-the-art deep learning models for accurate deepfake identification"
		},
		{
			icon: "⚡",
			title: "Real-time Analysis",
			description: "Get instant results with our optimized processing pipeline"
		},
		{
			icon: "🛡️",
			title: "Secure & Private",
			description: "Your images are processed securely and never stored permanently"
		},
		{
			icon: "📊",
			title: "Detailed Insights",
			description: "Comprehensive analysis with confidence scores and visual explanations"
		}
	]

	const stats = [
		{
			icon: "🎯",
			title: "Accuracy Rate",
			value: "99.2%",
			description: "Industry-leading detection accuracy",
			color: "green"
		},
		{
			icon: "⚡",
			title: "Processing Speed",
			value: "< 3s",
			description: "Average analysis time per image",
			color: "blue"
		},
		{
			icon: "🔄",
			title: "Images Analyzed",
			value: "50K+",
			description: "Successfully processed images",
			color: "purple"
		},
		{
			icon: "🛡️",
			title: "Security Score",
			value: "A+",
			description: "Enterprise-grade security",
			color: "yellow"
		}
	]

	return (
		<>
			<Navbar />
			
			{/* Hero Section */}
			<div className="min-h-screen relative flex items-center overflow-hidden dark:bg-black">
				{/* Enhanced Background Elements */}
				<div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-indigo-50/60 to-purple-50/80 dark:hidden"></div>
				<div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float-slow dark:hidden"></div>
				<div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-drift dark:hidden"></div>
				<div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-200/5 to-purple-200/5 rounded-full blur-3xl dark:hidden"></div>
				<div className="container mx-auto px-4 text-center relative z-10">
					<div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<div className="mb-8">
							<div className="inline-block p-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6 animate-float">
								<svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
								</svg>
							</div>
							<h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
								Deepfake Detection
							</h1>
							<p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
								Protect yourself from AI-generated deception with our advanced deep learning detection system
							</p>
							<div className="flex flex-col sm:flex-row gap-4 justify-center">
								<button 
									onClick={handleGetStarted}
									className="btn-primary-gradient text-lg px-8 py-4"
								>
									Get Started Now
								</button>
								<button className="btn-secondary text-lg px-8 py-4">
									Learn More
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Stats Section */}
			<div className="py-16 relative dark:bg-black">
				<div className="absolute inset-0 bg-gradient-to-b from-white/90 to-blue-50/50 dark:hidden"></div>
				<div className="absolute inset-0 bg-pattern-dots dark:hidden"></div>
				<div className="container mx-auto px-4 relative z-10">
					<div className="text-center mb-12">
						<h2 className="text-3xl font-bold text-gray-800 mb-4">Trusted by Thousands</h2>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto">
							Our platform has processed millions of images with exceptional accuracy and speed
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						{stats.map((stat, index) => (
							<div 
								key={index}
								className={`transition-all duration-700 ${
									isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
								}`}
								style={{ transitionDelay: `${index * 150}ms` }}
							>
								<StatsCard {...stat} />
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Features Section */}
			<div className="py-20 relative dark:bg-black">
				<div className="absolute inset-0 bg-gradient-to-br from-gray-50/80 via-blue-50/40 to-indigo-50/60 dark:hidden"></div>
				<div className="absolute inset-0 bg-pattern-grid dark:hidden"></div>
				<div className="container mx-auto px-4 relative z-10">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-gray-800 mb-4">Why Choose Our Platform?</h2>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto">
							Cutting-edge technology meets user-friendly design for the ultimate deepfake detection experience
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
						{features.map((feature, index) => (
							<div 
								key={index}
								className={`text-center p-6 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-500 transform hover:-translate-y-2 card-hover ${
									isVisible ? 'opacity-100' : 'opacity-0'
								}`}
								style={{ transitionDelay: `${index * 200}ms` }}
							>
								<div className="text-4xl mb-4 animate-float">{feature.icon}</div>
								<h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
								<p className="text-gray-600 leading-relaxed">{feature.description}</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* How It Works Section */}
			<div className="py-20 relative dark:bg-black">
				<div className="absolute inset-0 bg-gradient-to-b from-white/95 to-blue-50/30 dark:hidden"></div>
				<div className="absolute inset-0 bg-pattern-waves dark:hidden"></div>
				<div className="container mx-auto px-4 relative z-10">
					<div className="text-center mb-16">
						<h2 className="text-4xl font-bold text-gray-800 mb-4">How It Works</h2>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto">
							Simple three-step process to detect deepfakes in your images
						</p>
					</div>
					
					<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
						{[
							{ step: "1", title: "Upload Image", desc: "Drag & drop or select an image file from your device" },
							{ step: "2", title: "AI Analysis", desc: "Our advanced AI model analyzes the image for deepfake indicators" },
							{ step: "3", title: "Get Results", desc: "Receive detailed analysis with confidence scores and explanations" }
						].map((item, index) => (
							<div key={index} className="text-center relative">
								<div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4 animate-pulse-glow">
									{item.step}
								</div>
								<h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
								<p className="text-gray-600">{item.desc}</p>
								
								{/* Connector line */}
								{index < 2 && (
									<div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 transform -translate-y-1/2 z-0"></div>
								)}
							</div>
						))}
					</div>
				</div>
			</div>

			{/* CTA Section */}
			<div className="py-20 relative overflow-hidden dark:bg-black">
				<div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 dark:bg-black dark:from-black dark:via-black dark:to-black"></div>
				<div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 dark:hidden"></div>
				<div className="absolute top-0 left-0 w-full h-full bg-pattern-dots opacity-30 dark:hidden"></div>
				<div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float-slow"></div>
				<div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-drift"></div>
				<div className="container mx-auto px-4 text-center relative z-10">
					<h2 className="text-4xl font-bold text-white mb-6">Ready to Detect Deepfakes?</h2>
					<p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
						Join thousands of users who trust our platform for accurate deepfake detection
					</p>
					<button 
						onClick={handleGetStarted}
						className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg text-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
					>
						Start Detection Now
					</button>
				</div>
			</div>

			<Footer />
		</>
	)
}
