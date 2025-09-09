const ResultsScreen = ({
	handleRestart,
	calculateResults,
	questions,
	answers,
}) => {
	const { correct, incorrect } = calculateResults();
	const percentage = (correct / questions.length) * 100;

	return (
		<div className='flex flex-col items-center justify-center min-h-screen p-4'>
			<div className='glass-effect rounded-2xl shadow-2xl p-8 max-w-2xl w-full fade-in'>
				<h1 className='text-4xl font-bold text-center mb-8 text-gray-800'>
					Quiz Complete! 🎉
				</h1>

				<div className='mb-8'>
					<div className='text-center mb-6'>
						<div className='text-6xl font-bold mb-2 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent'>
							{percentage.toFixed(0)}%
						</div>
						<p className='text-gray-600'>Score</p>
					</div>

					<div className='grid grid-cols-2 gap-4 mb-6'>
						<div className='bg-green-50 rounded-xl p-6 text-center'>
							<div className='text-3xl font-bold text-green-600 mb-2'>
								{correct}
							</div>
							<p className='text-gray-600'>Correct Answers</p>
						</div>
						<div className='bg-red-50 rounded-xl p-6 text-center'>
							<div className='text-3xl font-bold text-red-600 mb-2'>
								{incorrect}
							</div>
							<p className='text-gray-600'>Incorrect Answers</p>
						</div>
					</div>

					<div className='border-t pt-6'>
						<h3 className='font-semibold text-lg mb-4 text-gray-700'>
							Answer Summary
						</h3>
						<div className='space-y-3 max-h-64 overflow-y-auto'>
							{questions.map((q, index) => (
								<div key={index} className='flex items-start space-x-3'>
									<span
										className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold ${
											answers[index] === q.correct_answer
												? 'bg-green-500'
												: 'bg-red-500'
										}`}>
										{index + 1}
									</span>
									<div className='flex-1'>
										<p className='text-sm text-gray-600 mb-1'>
											{q.question}
										</p>
										{answers[index] !== q.correct_answer && (
											<p className='text-xs text-gray-500'>
												Correct answer: {q.correct_answer}
											</p>
										)}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				<button
					onClick={handleRestart}
					className='w-full py-4 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 pulse-hover'>
					Play Again
				</button>
			</div>
		</div>
	);
};

export default ResultsScreen;
