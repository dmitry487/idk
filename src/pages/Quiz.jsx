import { useState, useEffect } from 'react'
import './Quiz.css'

function Quiz() {
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [quizFinished, setQuizFinished] = useState(false)

  const quizData = [
    {
      question: 'Как звали отца Люка Скайуокера?',
      answers: ['Оби-Ван Кеноби', 'Дарт Вейдер', 'Йода', 'Хан Соло'],
      correct: 1
    },
    {
      question: 'На какой планете родился Энакин Скайуокер?',
      answers: ['Татуин', 'Набу', 'Корусант', 'Алдераан'],
      correct: 0
    },
    {
      question: 'Как называется корабль Хана Соло?',
      answers: ['Звёздный Разрушитель', 'Тысячелетний Сокол', 'Звёздный Истребитель', 'Крейсер'],
      correct: 1
    },
    {
      question: 'Какой цвет светового меча у Люка Скайуокера?',
      answers: ['Красный', 'Синий', 'Зелёный', 'Фиолетовый'],
      correct: 2
    },
    {
      question: 'Кто убил императора Палпатина?',
      answers: ['Люк Скайуокер', 'Дарт Вейдер', 'Оби-Ван Кеноби', 'Йода'],
      correct: 1
    },
    {
      question: 'Как называется родная планета Чубакки?',
      answers: ['Кашиик', 'Эндор', 'Хот', 'Дагоба'],
      correct: 0
    },
    {
      question: 'Сколько фильмов в оригинальной трилогии?',
      answers: ['2', '3', '4', '5'],
      correct: 1
    },
    {
      question: 'Какой джедай обучал Люка Скайуокера?',
      answers: ['Йода', 'Оби-Ван Кеноби', 'Мейс Винду', 'Квай-Гон Джинн'],
      correct: 0
    },
    {
      question: 'Как называется армия клонов в Республике?',
      answers: ['Штурмовики', 'Клоны-солдаты', 'Великая армия Республики', 'Имперская гвардия'],
      correct: 2
    },
    {
      question: 'На какой планете происходила битва на Хоте?',
      answers: ['Хот', 'Эндор', 'Татуин', 'Явин'],
      correct: 0
    }
  ]

  useEffect(() => {
    setQuestions(quizData)
  }, [])

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex)
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
    setShowResult(true)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizFinished(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setQuizFinished(false)
  }

  if (questions.length === 0) {
    return <div className="loading">Загрузка викторины...</div>
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="quiz">
        <div className="quiz-result">
          <h2 className="result-title">Викторина завершена!</h2>
          <div className="result-score">
            <span className="score-number">{score}</span>
            <span className="score-total">из {questions.length}</span>
          </div>
          <div className="result-percentage">{percentage}%</div>
          <div className="result-message">
            {percentage >= 80 ? '🏆 Отличный результат! Вы настоящий фанат!' :
             percentage >= 60 ? '👍 Хорошо! Но есть куда расти' :
             percentage >= 40 ? '📚 Неплохо, продолжайте изучать вселенную!' :
             '💪 Попробуйте ещё раз!'}
          </div>
          <button onClick={restartQuiz} className="restart-btn">
            Начать заново
          </button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="quiz">
      <h2 className="page-title">🧠 Викторина Star Wars</h2>
      
      <div className="quiz-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <div className="progress-text">
          Вопрос {currentQuestion + 1} из {questions.length}
        </div>
      </div>

      <div className="quiz-container">
        <div className="question-card">
          <h3 className="question-text">{question.question}</h3>
          
          <div className="answers-grid">
            {question.answers.map((answer, index) => {
              let className = 'answer-button'
              if (showResult) {
                if (index === question.correct) {
                  className += ' correct'
                } else if (index === selectedAnswer && index !== question.correct) {
                  className += ' wrong'
                }
              }
              
              return (
                <button
                  key={index}
                  className={className}
                  onClick={() => !showResult && handleAnswer(index)}
                  disabled={showResult}
                >
                  {answer}
                </button>
              )
            })}
          </div>

          {showResult && (
            <div className="result-feedback">
              {selectedAnswer === question.correct ? (
                <div className="feedback correct-feedback">
                  ✅ Правильно! +1 балл
                </div>
              ) : (
                <div className="feedback wrong-feedback">
                  ❌ Неправильно. Правильный ответ: {question.answers[question.correct]}
                </div>
              )}
              <button onClick={nextQuestion} className="next-btn">
                {currentQuestion < questions.length - 1 ? 'Следующий вопрос →' : 'Завершить викторину'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Quiz

