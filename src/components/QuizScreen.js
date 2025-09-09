const QuizScreen = ({
	handlePreviousQuestion,
	handleAnswerSelect,
	handleNextQuestion,
	questions,
	currentQuestion,
	difficulty,
	selectedAnswer,
}) => {
	const question = questions[currentQuestion];
	const progress = ((currentQuestion + 1) / questions.length) * 100;

	return (
		<div className='flex flex-col items-center justify-center min-h-screen p-4'>
			<div className='glass-effect rounded-2xl shadow-2xl p-8 max-w-2xl w-full fade-in'>
				<div className='mb-6'>
					<div className='flex justify-between items-center mb-2'>
						<span className='text-sm font-semibold '>
							Question {currentQuestion + 1} of {questions.length}
						</span>
						<span className='text-sm font-semibold text-purple-600'>
							{difficulty} Mode
						</span>
					</div>
					<div className='w-full bg-gray-200 rounded-full h-2'>
						<div
							className='bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-300'
							style={{ width: `${progress}%` }}></div>
					</div>
				</div>

				<h2 className='text-2xl font-bold mb-6 '>{question.question}</h2>

				<div className='space-y-3 mb-8'>
					{question.all_answers.map((answer, index) => (
						<button
							key={index}
							onClick={() => handleAnswerSelect(answer)}
							className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 text-black ${
								selectedAnswer === answer
									? 'border-purple-500 bg-purple-50'
									: 'border-gray-300 hover:border-gray-400 bg-white'
							}`}>
							<span className='flex items-center'>
								<span
									className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${
										selectedAnswer === answer
											? 'border-purple-500 bg-purple-500'
											: 'border-gray-400'
									}`}>
									{selectedAnswer === answer && (
										<span className='text-white text-xs'>✓</span>
									)}
								</span>
								{answer}
							</span>
						</button>
					))}
				</div>

				<div className='flex justify-between'>
					<button
						onClick={handlePreviousQuestion}
						disabled={currentQuestion === 0}
						className={`px-6 py-3 rounded-lg font-semibold transition-all ${
							currentQuestion === 0
								? 'bg-gray-300 text-gray-500 cursor-not-allowed'
								: 'bg-gray-500 text-white hover:bg-gray-600'
						}`}>
						Previous
					</button>

					<button
						onClick={handleNextQuestion}
						disabled={!selectedAnswer}
						className={`px-8 py-3 rounded-lg font-semibold transition-all ${
							!selectedAnswer
								? 'bg-gray-300  cursor-not-allowed'
								: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600'
						}`}>
						{currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
					</button>
				</div>
			</div>
		</div>
	);
};

export default QuizScreen;
