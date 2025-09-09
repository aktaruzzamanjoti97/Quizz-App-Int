'use client';
import { useState } from 'react';
import HomeScreen from './HomeScreen';
import QuizScreen from './QuizScreen';
import ResultsScreen from './ResultsScreen';

const QuizApp = () => {
	const [gameState, setGameState] = useState('home');
	const [difficulty, setDifficulty] = useState('');
	const [questions, setQuestions] = useState([]);
	const [currentQuestion, setCurrentQuestion] = useState(0);
	const [answers, setAnswers] = useState([]);
	const [selectedAnswer, setSelectedAnswer] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const fetchQuestions = async (selectedDifficulty) => {
		setLoading(true);
		setError('');
		try {
			const response = await fetch(
				`https://opentdb.com/api.php?amount=5&difficulty=${selectedDifficulty.toLowerCase()}&type=multiple`
			);
			const data = await response.json();

			if (data.response_code === 0) {
				const formattedQuestions = data.results.map((q) => ({
					question: decodeHTML(q.question),
					correct_answer: decodeHTML(q.correct_answer),
					incorrect_answers: q.incorrect_answers.map((a) => decodeHTML(a)),
					all_answers: shuffleArray([
						decodeHTML(q.correct_answer),
						...q.incorrect_answers.map((a) => decodeHTML(a)),
					]),
				}));
				setQuestions(formattedQuestions);
				setAnswers(new Array(formattedQuestions.length).fill(null));
				setGameState('quiz');
			} else {
				setError('Failed to fetch questions. Please try again.');
			}
		} catch (err) {
			setError('Network error. Please check your connection.');
		} finally {
			setLoading(false);
		}
	};

	const decodeHTML = (html) => {
		const txt = document.createElement('textarea');
		txt.innerHTML = html;
		return txt.value;
	};

	const shuffleArray = (array) => {
		const newArray = [...array];
		for (let i = newArray.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[newArray[i], newArray[j]] = [newArray[j], newArray[i]];
		}
		return newArray;
	};

	const handleDifficultySelect = (diff) => {
		setDifficulty(diff);
		fetchQuestions(diff);
	};

	const handleAnswerSelect = (answer) => {
		setSelectedAnswer(answer);
	};

	const handleNextQuestion = () => {
		if (selectedAnswer) {
			const newAnswers = [...answers];
			newAnswers[currentQuestion] = selectedAnswer;
			setAnswers(newAnswers);

			if (currentQuestion < questions.length - 1) {
				setCurrentQuestion(currentQuestion + 1);
				setSelectedAnswer(answers[currentQuestion + 1] || '');
			} else {
				setGameState('results');
			}
		}
	};

	const handlePreviousQuestion = () => {
		if (currentQuestion > 0) {
			setCurrentQuestion(currentQuestion - 1);
			setSelectedAnswer(answers[currentQuestion - 1] || '');
		}
	};

	const calculateResults = () => {
		let correct = 0;
		let incorrect = 0;

		questions.forEach((q, index) => {
			if (answers[index] === q.correct_answer) {
				correct++;
			} else {
				incorrect++;
			}
		});

		return { correct, incorrect };
	};

	const handleRestart = () => {
		setGameState('home');
		setDifficulty('');
		setQuestions([]);
		setCurrentQuestion(0);
		setAnswers([]);
		setSelectedAnswer('');
		setError('');
	};

	return (
		<>
			{gameState === 'home' && (
				<HomeScreen
					error={error}
					loading={loading}
					handleDifficultySelect={handleDifficultySelect}
				/>
			)}
			{gameState === 'quiz' && questions.length > 0 && (
				<QuizScreen
					handlePreviousQuestion={handlePreviousQuestion}
					handleNextQuestion={handleNextQuestion}
					handleAnswerSelect={handleAnswerSelect}
					questions={questions}
					currentQuestion={currentQuestion}
					difficulty={difficulty}
					selectedAnswer={selectedAnswer}
				/>
			)}
			{gameState === 'results' && (
				<ResultsScreen
					questions={questions}
					handleRestart={handleRestart}
					calculateResults={calculateResults}
                    answers={answers}
				/>
			)}
		</>
	);
};

export default QuizApp;
