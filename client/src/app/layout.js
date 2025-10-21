import './globals.css'

export const metadata = {
	title: 'DeepFakeGuard - Advanced AI Deepfake Detection',
	description: 'Protect yourself from AI-generated deception with our advanced deep learning detection system. Upload images to detect deepfakes with high accuracy.',
	keywords: 'deepfake detection, AI security, image analysis, machine learning, deep learning, computer vision',
	authors: [{ name: 'DeepFakeGuard Team' }],
	creator: 'DeepFakeGuard',
	publisher: 'DeepFakeGuard',
	robots: 'index, follow',
	openGraph: {
		title: 'DeepFakeGuard - Advanced AI Deepfake Detection',
		description: 'Protect yourself from AI-generated deception with our advanced deep learning detection system.',
		type: 'website',
		locale: 'en_US',
		siteName: 'DeepFakeGuard',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'DeepFakeGuard - Advanced AI Deepfake Detection',
		description: 'Protect yourself from AI-generated deception with our advanced deep learning detection system.',
	},
}

export default function RootLayout({ children }) {
	return (
		<html lang="en" className="scroll-smooth">
			<head>
				<link rel="icon" href="/favicon.ico" />
				<link rel="apple-touch-icon" href="/favicon.ico" />
				<meta name="theme-color" content="#3B82F6" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
			</head>
			<body className="antialiased bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen dark:from-slate-900 dark:via-gray-900 dark:to-black">
				{/* Background Pattern */}
				<div className="fixed inset-0 -z-10">
					{/* Solid black overlay in dark mode */}
					<div className="absolute inset-0 opacity-0 dark:opacity-100 bg-black"></div>
					<div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-gray-800/30 dark:via-gray-800/10 dark:to-gray-900/30"></div>
					<div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"></div>
					<div className="absolute top-0 left-0 w-full h-full bg-pattern-dots opacity-40 dark:opacity-20"></div>
				</div>
				{children}
			</body>
		</html>
	)
}
