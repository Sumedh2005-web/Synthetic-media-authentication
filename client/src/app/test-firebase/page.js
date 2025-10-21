'use client'
import { useState } from 'react'
import { db, auth } from '../../lib/firebaseConfig'
import { addDoc, collection, serverTimestamp, getDocs } from 'firebase/firestore'

export default function TestFirebase() {
	const [status, setStatus] = useState('')
	const [logs, setLogs] = useState([])

	const addLog = (message) => {
		const timestamp = new Date().toLocaleTimeString()
		setLogs(prev => [...prev, `[${timestamp}] ${message}`])
		console.log(message)
	}

	const testFirebase = async () => {
		setStatus('testing')
		setLogs([])
		
		try {
			addLog('Starting Firebase test...')
			
			// Test 1: Check if Firebase objects exist
			addLog(`DB object: ${db ? 'OK' : 'NULL'}`)
			addLog(`Auth object: ${auth ? 'OK' : 'NULL'}`)
			
			if (!db) {
				throw new Error('Firebase DB not initialized')
			}
			
			// Test 2: Check current user
			const user = auth.currentUser
			addLog(`Current user: ${user ? user.email : 'Not signed in'}`)
			
			// Test 3: Try to create a collection reference
			const testCollection = collection(db, 'test')
			addLog('Collection reference created successfully')
			
			// Test 4: Try to add a test document
			const testData = {
				test: true,
				timestamp: serverTimestamp(),
				message: 'Firebase test document'
			}
			
			addLog('Attempting to add test document...')
			const docRef = await addDoc(testCollection, testData)
			addLog(`Test document added with ID: ${docRef.id}`)
			
			// Test 5: Try to read from the collection
			addLog('Attempting to read from test collection...')
			const snapshot = await getDocs(testCollection)
			addLog(`Found ${snapshot.size} documents in test collection`)
			
			// Test 6: Try to add to feedback collection
			addLog('Testing feedback collection...')
			const feedbackCollection = collection(db, 'feedback')
			const feedbackData = {
				user: 'test@example.com',
				message: 'Test feedback submission',
				rating: 5,
				status: 'test',
				createdAt: serverTimestamp()
			}
			
			const feedbackRef = await addDoc(feedbackCollection, feedbackData)
			addLog(`Feedback document added with ID: ${feedbackRef.id}`)
			
			setStatus('success')
			addLog('✅ All Firebase tests passed!')
			
		} catch (error) {
			setStatus('error')
			addLog(`❌ Error: ${error.message}`)
			addLog(`Error code: ${error.code}`)
			addLog(`Error stack: ${error.stack}`)
		}
	}

	return (
		<div className="min-h-screen bg-gray-50 py-8">
			<div className="container mx-auto px-4">
				<div className="max-w-4xl mx-auto">
					<h1 className="text-3xl font-bold text-gray-800 mb-6">Firebase Connection Test</h1>
					
					<div className="bg-white rounded-lg shadow-lg p-6 mb-6">
						<button
							onClick={testFirebase}
							disabled={status === 'testing'}
							className={`px-6 py-3 rounded-lg font-semibold ${
								status === 'testing'
									? 'bg-gray-400 cursor-not-allowed'
									: 'bg-blue-600 hover:bg-blue-700'
							} text-white`}
						>
							{status === 'testing' ? 'Testing...' : 'Test Firebase Connection'}
						</button>
						
						{status && (
							<div className={`mt-4 p-4 rounded-lg ${
								status === 'success' ? 'bg-green-50 text-green-800' :
								status === 'error' ? 'bg-red-50 text-red-800' :
								'bg-blue-50 text-blue-800'
							}`}>
								Status: {status}
							</div>
						)}
					</div>
					
					{logs.length > 0 && (
						<div className="bg-gray-900 text-green-400 rounded-lg p-4 font-mono text-sm">
							<div className="mb-2 font-bold text-white">Console Logs:</div>
							{logs.map((log, index) => (
								<div key={index} className="mb-1">{log}</div>
							))}
						</div>
					)}
				</div>
			</div>
		</div>
	)
}
