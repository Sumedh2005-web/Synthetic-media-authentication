export default function LoadingSpinner({ size = "medium", text = "Loading..." }) {
	const sizeClasses = {
		small: "w-6 h-6",
		medium: "w-8 h-8",
		large: "w-12 h-12",
		xl: "w-16 h-16"
	}

	return (
		<div className="flex flex-col items-center justify-center">
			<div className={`${sizeClasses[size]} relative`}>
				{/* Outer ring */}
				<div className="absolute inset-0 rounded-full border-4 border-gray-200"></div>
				
				{/* Animated ring */}
				<div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin"></div>
				
				{/* Inner dot */}
				<div className="absolute inset-2 rounded-full bg-blue-600 animate-pulse"></div>
			</div>
			
			{text && (
				<p className="mt-3 text-sm text-gray-600 font-medium">{text}</p>
			)}
		</div>
	)
}

// Variant with dots animation
export function LoadingDots({ text = "Loading" }) {
	return (
		<div className="flex flex-col items-center justify-center">
			<div className="flex space-x-1">
				<div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
				<div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
				<div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
			</div>
			{text && (
				<p className="mt-2 text-sm text-gray-600 font-medium">{text}</p>
			)}
		</div>
	)
}

// Variant with pulse animation
export function LoadingPulse({ size = "medium", text = "Loading..." }) {
	const sizeClasses = {
		small: "w-6 h-6",
		medium: "w-8 h-8",
		large: "w-12 h-12",
		xl: "w-16 h-16"
	}

	return (
		<div className="flex flex-col items-center justify-center">
			<div className={`${sizeClasses[size]} bg-blue-600 rounded-full animate-pulse`}></div>
			{text && (
				<p className="mt-3 text-sm text-gray-600 font-medium">{text}</p>
			)}
		</div>
	)
}

