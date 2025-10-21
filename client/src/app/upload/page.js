'use client'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function Upload() {
	const [uploadedImage, setUploadedImage] = useState(null)
	const [serverUrl, setServerUrl] = useState('http://localhost:5000')
	const [result, setResult] = useState(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState('')
	const [uploadProgress, setUploadProgress] = useState(0)
	const [isVisible, setIsVisible] = useState(false)

	useEffect(() => {
		setIsVisible(true)
	}, [])

	const chartOptions = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				position: 'bottom',
				labels: {
					font: {
						size: 14
					},
					padding: 20,
					usePointStyle: true,
					pointStyle: 'circle'
				}
			},
			tooltip: {
				backgroundColor: 'rgba(0, 0, 0, 0.8)',
				titleColor: 'white',
				bodyColor: 'white',
				cornerRadius: 8,
				displayColors: true
			}
		}
	}

	// Enhanced drag and drop functionality
	const handleDragOver = (e) => {
		e.preventDefault()
	}

	const handleDragLeave = () => {
		// Handle drag leave
	}

	const handleDrop = (e) => {
		e.preventDefault()
		const file = e.dataTransfer.files[0]
		handleFileSelection(file)
	}

	const handleFileSelection = (file) => {
		if (!file) return

		// Validate file type
		if (!file.type.startsWith('image/')) {
			setError('Please select an image file (JPEG, PNG, etc.)')
			return
		}

		// Validate file size (5MB limit)
		if (file.size > 5 * 1024 * 1024) {
			setError('File size must be less than 5MB')
			return
		}

		setError('')
		setUploadedImage(file)
		setResult(null)
		setUploadProgress(0)
	}

	const handleImageChange = (e) => {
		const file = e.target.files[0]
		handleFileSelection(file)
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		
		if (!uploadedImage) {
			setError('Please select an image file')
			return
		}

		if (!serverUrl) {
			setError('Please enter the server URL')
			return
		}

		setError('')
		setResult(null)
		setLoading(true)
		setUploadProgress(0)

		// Simulate upload progress
		const progressInterval = setInterval(() => {
			setUploadProgress(prev => {
				if (prev >= 90) {
					clearInterval(progressInterval)
					return 90
				}
				return prev + 10
			})
		}, 200)

		try {
			const formData = new FormData()
			formData.append('file', uploadedImage)

			const response = await axios.post(`${serverUrl}/predict`, formData, {
				headers: {
					'Content-Type': 'multipart/form-data',
				},
				timeout: 30000,
			})

			clearInterval(progressInterval)
			setUploadProgress(100)

			// Handle the new response format
			const data = response.data
			
			if (data.analysis_type === 'face_deepfake_detection') {
				// Face analysis successful
				setResult({
					prediction: data.prediction,
					confidence_real: data.confidence_real,
					confidence_fake: data.confidence_fake,
					has_face: true,
					analysis_type: 'Face Deepfake Detection',
					analysis_details: data.analysis_details,
					entity_type: data.entity_type,
					entity_confidence: data.entity_confidence
				})
			} else if (data.analysis_type === 'general_image_analysis') {
				// No face detected - show general analysis
				setResult({
					prediction: 'no_face',
					message: data.message,
					has_face: false,
					analysis_type: 'General Image Analysis',
					analysis_details: data.analysis_details,
					recommendations: data.recommendations,
					entity_type: data.entity_type,
					entity_confidence: data.entity_confidence
				})
			} else {
				// Error case
				setError(data.error || 'Analysis failed')
			}

		} catch (error) {
			clearInterval(progressInterval)
			setUploadProgress(0)
			
			if (error.response) {
				setError(`Server error: ${error.response.data.error || error.response.statusText}`)
			} else if (error.request) {
				setError('Network error: Unable to connect to server')
			} else {
				setError(`Error: ${error.message}`)
			}
		} finally {
			setLoading(false)
		}
	}

	const resetForm = () => {
		setUploadedImage(null)
		setResult(null)
		setError('')
		setUploadProgress(0)
	}

	return (
		<>
			<Navbar />
			<div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
				<div className="container mx-auto px-4">
					{/* Header */}
					<div className={`text-center mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
						<h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
							Deepfake Detection
						</h1>
						<p className="text-xl text-gray-600 max-w-2xl mx-auto">
							Upload an image to analyze and detect potential deepfake manipulation using advanced AI
						</p>
					</div>

					{/* Main content with enhanced layout */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
						{/* Left column: Input section */}
						<div className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: '200ms' }}>
							<h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
								<svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
								</svg>
								Image Analysis
							</h2>
							
							{/* Image Analysis Section */}
							<div className="space-y-6">
								{/* Server URL Input */}
								<div>
									<label className="block text-sm font-semibold text-gray-700 mb-2">Server URL</label>
									<div className="relative">
										<input
											type="text"
											placeholder="Enter API server URL (e.g., http://localhost:5000)"
											className="w-full px-4 py-3 border border-gray-300 rounded-xl bg-white/50 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
											onChange={(e) => setServerUrl(e.target.value)}
											value={serverUrl}
										/>
										<div className="absolute inset-y-0 right-0 pr-3 flex items-center">
											<svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"></path>
											</svg>
										</div>
									</div>
								</div>

								{/* File Upload Area */}
								<div>
									<label className="block text-sm font-semibold text-gray-700 mb-2">Upload Image</label>
									<div
										onDragOver={handleDragOver}
										onDragLeave={handleDragLeave}
										onDrop={handleDrop}
										className="border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 border-gray-300 hover:border-blue-400 hover:bg-blue-50/50"
									>
										<div className="flex flex-col items-center">
											<div className="w-16 h-16 mb-4 transition-all duration-300 text-gray-400 hover:text-blue-500">
												<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
												</svg>
											</div>
											<p className="text-lg font-medium text-gray-700 mb-2">
												Drag and drop your image here
											</p>
											<p className="text-gray-500 mb-4">
												or click to browse files
											</p>
											<input
												type="file"
												accept="image/*"
												onChange={(e) => handleFileSelection(e.target.files[0])}
												className="hidden"
												id="file-upload"
											/>
											<label
												htmlFor="file-upload"
												className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 cursor-pointer"
											>
												Choose Image
											</label>
										</div>
									</div>
								</div>

								{/* Image Preview */}
								{uploadedImage && (
									<div className="animate-fadeIn">
										<h3 className="text-sm font-semibold text-gray-700 mb-3">Image Preview</h3>
										<div className="relative rounded-xl overflow-hidden border bg-white shadow-md">
											<div className="h-40 flex items-center justify-center">
												<img
													src={URL.createObjectURL(uploadedImage)}
													alt="Uploaded Preview"
													className="max-h-40 max-w-full object-contain"
												/>
											</div>
											<div className="p-3 bg-gray-50">
												<p className="text-sm text-gray-600 truncate">
													{uploadedImage.name}
												</p>
												<p className="text-xs text-gray-500">
													{(uploadedImage.size / 1024).toFixed(1)} KB
												</p>
											</div>
											<button
												onClick={resetForm}
												className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors duration-200"
											>
												<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
													<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
												</svg>
											</button>
										</div>
									</div>
								)}

								{/* Error Display */}
								{error && (
									<div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start">
										<svg className="w-5 h-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
											<path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path>
										</svg>
										<div>
											<p className="text-sm font-medium text-red-800">{error}</p>
										</div>
									</div>
								)}

								{/* Upload Progress */}
								{uploadProgress > 0 && (
									<div className="space-y-2">
										<div className="flex justify-between text-sm text-gray-600">
											<span>Uploading...</span>
											<span>{uploadProgress}%</span>
										</div>
										<div className="w-full bg-gray-200 rounded-full h-2">
											<div 
												className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
												style={{ width: `${uploadProgress}%` }}
											></div>
										</div>
									</div>
								)}

								{/* Submit Button */}
								<button
									onClick={handleSubmit}
									disabled={loading || !uploadedImage || !serverUrl}
									className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 transform ${
										loading || !uploadedImage || !serverUrl
											? 'bg-gray-400 cursor-not-allowed opacity-50'
											: 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 hover:scale-105 shadow-lg hover:shadow-xl'
									} text-white`}
								>
									{loading ? (
										<span className="flex items-center justify-center">
											<svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
												<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
												<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
											</svg>
											Processing...
										</span>
									) : (
										'Analyze Image'
									)}
								</button>
							</div>
						</div>

						{/* Right column: Results section */}
						{/* Analysis Results */}
						{result && (
							<div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '400ms' }}>
								<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
									<h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
										<svg className="w-6 h-6 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
										</svg>
										Analysis Results
									</h3>

									{/* Result Header */}
									<div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 p-6 bg-gray-50 rounded-xl">
										<div className="flex items-center mb-4 md:mb-0">
											<div className={`w-4 h-4 rounded-full mr-3 ${
												result.prediction === 'real' ? 'bg-green-500' : 
												result.prediction === 'no_face' ? 'bg-blue-500' : 
												result.prediction === 'uncertain' ? 'bg-yellow-500' : 'bg-red-500'
											}`}></div>
											<h3 className="text-xl font-bold text-gray-800">
												{result.prediction === 'real' ? '✅ Authentic Image' : 
												 result.prediction === 'no_face' ? '🔍 No Face Detected' : 
												 result.prediction === 'uncertain' ? '⚠️ Uncertain - Low Confidence' : '🚨 Deepfake Detected'}
											</h3>
										</div>
										
										<div className="text-sm text-gray-600">
											Analysis Type: <span className="font-semibold">{result.analysis_type}</span>
										</div>
									</div>

									{/* Face Analysis Results */}
									{result.has_face && (
										<>
											{/* Confidence Bar */}
											<div className="mb-6">
												<div className="flex justify-between text-sm text-gray-600 mb-2">
													<span>Authentic: {(result.confidence_real * 100).toFixed(1)}%</span>
													<span>Deepfake: {(result.confidence_fake * 100).toFixed(1)}%</span>
												</div>
												<div className="w-full bg-gray-200 rounded-full h-3">
													<div 
														className={`h-3 rounded-full transition-all duration-1000 ${
															result.prediction === 'real' ? 'bg-green-500' : result.prediction === 'uncertain' ? 'bg-yellow-500' : 'bg-red-500'
														}`}
														style={{ width: `${Math.max(result.confidence_real, result.confidence_fake) * 100}%` }}
													></div>
												</div>
											</div>

											{/* Confidence Chart */}
											<div className="mb-8">
												<h4 className="text-lg font-semibold text-gray-800 mb-4">Confidence Breakdown</h4>
												<div className="w-full h-64">
													<Pie
														data={{
															labels: ['Authentic', 'Deepfake'],
															datasets: [{
																data: [result.confidence_real, result.confidence_fake],
																backgroundColor: ['#10B981', '#EF4444'],
																borderColor: ['#059669', '#DC2626'],
																borderWidth: 2,
															}]
														}}
														options={chartOptions}
													/>
												</div>
											</div>
										</>
									)}

									{/* General Analysis Results */}
									{!result.has_face && (
										<div className="mb-8">
											<div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
												<h4 className="text-lg font-semibold text-blue-800 mb-3">Image Analysis Summary</h4>
												<p className="text-blue-700 mb-4">{result.message}</p>
												
												{result.analysis_details && result.analysis_details.manipulation_indicators && (
													<div className="mb-4">
														<h5 className="font-semibold text-blue-800 mb-2">Manipulation Indicators:</h5>
														<ul className="list-disc list-inside text-blue-700 space-y-1">
															{result.analysis_details.manipulation_indicators.map((indicator, index) => (
																<li key={index}>{indicator}</li>
															))}
														</ul>
													</div>
												)}
											</div>

											{result.recommendations && (
												<div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
													<h4 className="text-lg font-semibold text-yellow-800 mb-3">Recommendations</h4>
													<ul className="list-disc list-inside text-yellow-700 space-y-2">
														{result.recommendations.map((rec, index) => (
															<li key={index}>{rec}</li>
														))}
													</ul>
												</div>
											)}
										</div>
									)}

									{/* Analysis Details */}
									{result.analysis_details && (
										<div className="mb-8">
											<h4 className="text-lg font-semibold text-gray-800 mb-4">Analysis Details</h4>
											<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
												<div className="bg-gray-50 p-4 rounded-lg">
													<span className="text-sm font-medium text-gray-600">Image Type:</span>
													<p className="text-gray-800">{result.analysis_details.image_type || 'Unknown'}</p>
												</div>
												<div className="bg-gray-50 p-4 rounded-lg">
													<span className="text-sm font-medium text-gray-600">Face Detection:</span>
													<p className="text-gray-800">{result.analysis_details.has_face ? 'Yes' : 'No'}</p>
												</div>
												{result.analysis_details.face_count && (
													<div className="bg-gray-50 p-4 rounded-lg">
														<span className="text-sm font-medium text-gray-600">Faces Found:</span>
														<p className="text-gray-800">{result.analysis_details.face_count}</p>
													</div>
												)}
											</div>
										</div>
									)}

									{/* Action Buttons */}
									<div className="flex flex-col sm:flex-row gap-4">
										<button
											onClick={resetForm}
											className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors duration-200"
										>
											Analyze Another Image
										</button>
										<button
											onClick={() => {
												// Download report functionality
												const report = `Analysis Report\n\nPrediction: ${result.prediction}\nAnalysis Type: ${result.analysis_type}\nHas Face: ${result.has_face}\n\nAnalysis Details:\n${JSON.stringify(result.analysis_details, null, 2)}`
												const blob = new Blob([report], { type: 'text/plain' })
												const url = URL.createObjectURL(blob)
												const a = document.createElement('a')
												a.href = url
												a.download = 'deepfake-analysis-report.txt'
												a.click()
												URL.revokeObjectURL(url)
											}}
											className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors duration-200"
										>
											Download Report
										</button>
									</div>
								</div>
							</div>
						)}
					</div>
					
					{/* Footer Info */}
					<div className="text-center mt-12 text-gray-500 text-sm">
						<p>🔬 For research and educational purposes only • Powered by advanced AI models</p>
					</div>
				</div>
			</div>

			{/* Custom CSS for animations */}
			<style jsx>{`
				@keyframes fadeIn {
					from { opacity: 0; transform: translateY(10px); }
					to { opacity: 1; transform: translateY(0); }
				}
				.animate-fadeIn {
					animation: fadeIn 0.5s ease-out forwards;
				}
			`}</style>
			
			<Footer />
		</>
	)
}