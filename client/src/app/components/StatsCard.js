export default function StatsCard({ icon, title, value, description, trend, color = "blue" }) {
	const colorClasses = {
		blue: "text-blue-600 bg-blue-50 border-blue-200",
		green: "text-green-600 bg-green-50 border-green-200",
		purple: "text-purple-600 bg-purple-50 border-purple-200",
		red: "text-red-600 bg-red-50 border-red-200",
		yellow: "text-yellow-600 bg-yellow-50 border-yellow-200"
	}

	const iconColorClasses = {
		blue: "bg-blue-100 text-blue-600",
		green: "bg-green-100 text-green-600",
		purple: "bg-purple-100 text-purple-600",
		red: "bg-red-100 text-red-600",
		yellow: "bg-yellow-100 text-yellow-600"
	}

	return (
		<div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
			<div className="flex items-center justify-between mb-4">
				<div className={`w-12 h-12 rounded-lg ${iconColorClasses[color]} flex items-center justify-center`}>
					{icon}
				</div>
				{trend && (
					<div className={`text-sm font-medium ${
						trend > 0 ? 'text-green-600' : 'text-red-600'
					}`}>
						{trend > 0 ? '+' : ''}{trend}%
					</div>
				)}
			</div>
			
			<h3 className="text-2xl font-bold text-gray-900 mb-2">{value}</h3>
			<p className="text-gray-600 font-medium mb-1">{title}</p>
			{description && (
				<p className="text-sm text-gray-500">{description}</p>
			)}
		</div>
	)
}

// Variant with gradient background
export function StatsCardGradient({ icon, title, value, description, gradient = "blue" }) {
	const gradientClasses = {
		blue: "from-blue-500 to-purple-600",
		green: "from-green-500 to-blue-600",
		purple: "from-purple-500 to-pink-600",
		red: "from-red-500 to-pink-600",
		yellow: "from-yellow-500 to-orange-600"
	}

	return (
		<div className={`bg-gradient-to-br ${gradientClasses[gradient]} rounded-xl p-6 text-white relative overflow-hidden`}>
			{/* Background pattern */}
			<div className="absolute inset-0 opacity-10">
				<div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full -mr-16 -mt-16"></div>
				<div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full -ml-12 -mb-12"></div>
			</div>
			
			<div className="relative z-10">
				<div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-4 backdrop-blur-sm">
					<div className="text-white">
						{icon}
					</div>
				</div>
				
				<h3 className="text-3xl font-bold mb-2">{value}</h3>
				<p className="text-white/90 font-medium mb-1">{title}</p>
				{description && (
					<p className="text-white/80 text-sm">{description}</p>
				)}
			</div>
		</div>
	)
}

// Variant with animated counter
export function StatsCardAnimated({ icon, title, value, description, duration = 2000 }) {
	return (
		<div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
			<div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mb-4">
				{icon}
			</div>
			
			<h3 className="text-2xl font-bold text-gray-900 mb-2">
				<span className="counter" data-target={value}>0</span>
			</h3>
			<p className="text-gray-600 font-medium mb-1">{title}</p>
			{description && (
				<p className="text-sm text-gray-500">{description}</p>
			)}
		</div>
	)
}

