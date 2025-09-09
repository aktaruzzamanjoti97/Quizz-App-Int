const HomeScreen = ({ error, loading, handleDifficultySelect }) => (
	<div className='flex flex-col items-center justify-center min-h-screen p-4'>
		<div className='glass-effect rounded-2xl shadow-2xl p-8 max-w-md w-full fade-in'>
			<h1 className='text-4xl font-bold text-center mb-2'>Quiz Master</h1>
			<p className='text-center mb-8'>
				Test your knowledge with our trivia quiz!
			</p>

			<h2 className='text-xl font-semibold text-center mb-6 '>
				Choose Difficulty Level
			</h2>

			{error && (
				<div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4'>
					{error}
				</div>
			)}

			<div className='space-y-4'>
				{['Easy', 'Medium', 'Hard'].map((diff) => (
					<button
						key={diff}
						onClick={() => handleDifficultySelect(diff)}
						disabled={loading}
						className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all duration-300 pulse-hover ${
							diff === 'Easy'
								? 'bg-green-500 hover:bg-green-600'
								: diff === 'Medium'
								? 'bg-yellow-500 hover:bg-yellow-600'
								: 'bg-red-500 hover:bg-red-600'
						} ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}>
						{loading ? 'Loading...' : diff}
					</button>
				))}
			</div>
		</div>
	</div>
);

export default HomeScreen;
