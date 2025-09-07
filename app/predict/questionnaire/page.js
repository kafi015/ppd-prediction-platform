"use client"
import { useState } from "react"
import { ArrowLeft, ArrowRight, Brain, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"

const questions = [
  {
    id: 1,
    english: "I have been able to laugh and see the funny side of things",
    bengali: "আমি হাসতে এবং জিনিসের মজার দিকটি দেখতে পেরেছি",
    options: [
      { text: "As much as I always could (যতটা সবসময় পারতাম)", score: 0 },
      { text: "Not quite so much now (এখন ততটা না)", score: 1 },
      { text: "Definitely not so much now (নিশ্চিতভাবে এখন ততটা না)", score: 2 },
      { text: "Not at all (একেবারেই না)", score: 3 },
    ],
  },
  {
    id: 2,
    english: "I have looked forward with enjoyment to things",
    bengali: "আমি আনন্দের সাথে কোনো কিছুর অপেক্ষায় থেকেছি",
    options: [
      { text: "As much as I ever did (যতটা সবসময় করতাম)", score: 0 },
      { text: "Rather less than I used to (আগের চেয়ে কিছুটা কম)", score: 1 },
      { text: "Definitely less than I used to (নিশ্চিতভাবে আগের চেয়ে কম)", score: 2 },
      { text: "Hardly at all (প্রায় কিছুই না)", score: 3 },
    ],
  },
  {
    id: 3,
    english: "I have blamed myself unnecessarily when things went wrong",
    bengali: "যখন কিছু ভুল হয়েছে তখন আমি অপ্রয়োজনে নিজেকে দোষ দিয়েছি",
    options: [
      { text: "Yes, most of the time (হ্যাঁ, বেশিরভাগ সময়)", score: 3 },
      { text: "Yes, some of the time (হ্যাঁ, কিছু সময়)", score: 2 },
      { text: "Not very often (খুব বেশি না)", score: 1 },
      { text: "No, never (না, কখনো না)", score: 0 },
    ],
  },
  {
    id: 4,
    english: "I have been anxious or worried for no good reason",
    bengali: "আমি কোনো ভালো কারণ ছাড়াই উদ্বিগ্ন বা চিন্তিত ছিলাম",
    options: [
      { text: "No, not at all (না, একেবারেই না)", score: 0 },
      { text: "Hardly ever (প্রায় কখনো না)", score: 1 },
      { text: "Yes, sometimes (হ্যাঁ, মাঝে মাঝে)", score: 2 },
      { text: "Yes, very often (হ্যাঁ, খুবই ঘন ঘন)", score: 3 },
    ],
  },
  {
    id: 5,
    english: "I have felt scared or panicky for no very good reason",
    bengali: "আমি ভালো কোনো কারণ ছাড়াই ভীত বা আতঙ্কিত অনুভব করেছি",
    options: [
      { text: "Yes, quite a lot (হ্যাঁ, অনেকবার)", score: 3 },
      { text: "Yes, sometimes (হ্যাঁ, মাঝে মাঝে)", score: 2 },
      { text: "No, not much (না, তেমন না)", score: 1 },
      { text: "No, not at all (না, একেবারেই না)", score: 0 },
    ],
  },
  {
    id: 6,
    english: "Things have been getting on top of me",
    bengali: "সবকিছু আমার উপর চাপ সৃষ্টি করছিল",
    options: [
      {
        text: "Yes, most of the time I haven't been able to cope at all (হ্যাঁ, বেশিরভাগ সময় আমি কিছুতেই মানিয়ে নিতে পারিনি)",
        score: 3,
      },
      {
        text: "Yes, sometimes I haven't been coping as well as usual (হ্যাঁ, মাঝে মাঝে আমি আগের মতো মানিয়ে নিতে পারিনি)",
        score: 2,
      },
      { text: "No, most of the time I have coped quite well (না, বেশিরভাগ সময় আমি ভালোভাবে মানিয়ে নিয়েছি)", score: 1 },
      { text: "No, I have been coping as well as ever (না, আমি সবসময় যেমন মানিয়ে নিই তেমনই নিয়েছি)", score: 0 },
    ],
  },
  {
    id: 7,
    english: "I have been so unhappy that I have had difficulty sleeping",
    bengali: "আমি এতটা দুঃখিত ছিলাম যে আমার ঘুমাতে সমস্যা হয়েছে",
    options: [
      { text: "Yes, most of the time (হ্যাঁ, বেশিরভাগ সময়)", score: 3 },
      { text: "Yes, sometimes (হ্যাঁ, মাঝে মাঝে)", score: 2 },
      { text: "Not very often (খুব বেশি না)", score: 1 },
      { text: "No, not at all (না, একেবারেই না)", score: 0 },
    ],
  },
  {
    id: 8,
    english: "I have felt sad or miserable",
    bengali: "আমি দুঃখিত বা অসহায় অনুভব করেছি",
    options: [
      { text: "Yes, most of the time (হ্যাঁ, বেশিরভাগ সময়)", score: 3 },
      { text: "Yes, quite often (হ্যাঁ, প্রায়ই)", score: 2 },
      { text: "Not very often (খুব বেশি না)", score: 1 },
      { text: "No, not at all (না, একেবারেই না)", score: 0 },
    ],
  },
  {
    id: 9,
    english: "I have been so unhappy that I have been crying",
    bengali: "আমি এতটা দুঃখিত ছিলাম যে আমি কেঁদেছি",
    options: [
      { text: "Yes, most of the time (হ্যাঁ, বেশিরভাগ সময়)", score: 3 },
      { text: "Yes, quite often (হ্যাঁ, প্রায়ই)", score: 2 },
      { text: "Only occasionally (শুধু মাঝেমধ্যে)", score: 1 },
      { text: "No, never (না, কখনো না)", score: 0 },
    ],
  },
  {
    id: 10,
    english: "The thought of harming myself has occurred to me",
    bengali: "নিজেকে আঘাত করার চিন্তা আমার মাথায় এসেছে",
    options: [
      { text: "Yes, quite often (হ্যাঁ, প্রায়ই)", score: 3 },
      { text: "Sometimes (মাঝে মাঝে)", score: 2 },
      { text: "Hardly ever (প্রায় কখনো না)", score: 1 },
      { text: "Never (কখনো না)", score: 0 },
    ],
  },
]

export default function QuestionnairePage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [totalScore, setTotalScore] = useState(0)

  const handleAnswer = (questionId, score) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: score,
    }))
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateResults = () => {
    const score = Object.values(answers).reduce((sum, score) => sum + score, 0)
    setTotalScore(score)
    setShowResults(true)
  }

  const getRiskLevel = (score) => {
    if (score <= 9) return { level: "Low", color: "text-green-600", bgColor: "bg-green-100" }
    if (score <= 12) return { level: "Moderate", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { level: "High", color: "text-red-600", bgColor: "bg-red-100" }
  }

  const getRecommendation = (score) => {
    if (score <= 9) {
      return "Your responses suggest a low risk for postpartum depression. Continue monitoring your mental health and maintain healthy habits."
    }
    if (score <= 12) {
      return "Your responses suggest moderate risk. Consider speaking with a healthcare provider about your feelings and experiences."
    }
    return "Your responses suggest higher risk for postpartum depression. We strongly recommend consulting with a healthcare professional as soon as possible."
  }

  if (showResults) {
    const risk = getRiskLevel(totalScore)
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">Your Screening Results</h1>
              <p className="text-gray-600">Based on the Edinburgh Postnatal Depression Scale (EPDS)</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">{totalScore}/30</div>
                <div className="text-gray-600">Total Score</div>
              </div>
              <div className="text-center">
                <div className={`inline-block px-4 py-2 rounded-full ${risk.bgColor} ${risk.color} font-semibold`}>
                  {risk.level} Risk
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-blue-600" />
                Recommendation
              </h3>
              <p className="text-gray-700">{getRecommendation(totalScore)}</p>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-blue-800">Important Note</h3>
              <p className="text-blue-700">
                This screening tool is not a diagnostic instrument. It's designed to help identify potential risk
                factors. A proper diagnosis can only be made by a qualified healthcare professional.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/predict/ml-based"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold text-center hover:shadow-lg transition-shadow"
              >
                Try Advanced ML Prediction
              </Link>
              <Link
                href="/appointment"
                className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full font-semibold text-center hover:bg-purple-50 transition-colors"
              >
                Book Professional Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Quick PPD Screening</h1>
              <span className="text-sm text-gray-500">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-2">In the past 7 days (গত ৭ দিনে):</p>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{question.english}</h2>
            <p className="text-lg text-gray-700 mb-6">{question.bengali}</p>

            <div className="space-y-3">
              {question.options.map((option, index) => (
                <label
                  key={index}
                  className={`block p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    answers[question.id] === option.score
                      ? "border-purple-600 bg-purple-50"
                      : "border-gray-200 hover:border-purple-300"
                  }`}
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={option.score}
                    checked={answers[question.id] === option.score}
                    onChange={() => handleAnswer(question.id, option.score)}
                    className="sr-only"
                  />
                  <span className="text-gray-800">{option.text}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={prevQuestion}
              disabled={currentQuestion === 0}
              className={`flex items-center px-6 py-3 rounded-full font-semibold transition-colors ${
                currentQuestion === 0
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={calculateResults}
                disabled={answers[question.id] === undefined}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-colors ${
                  answers[question.id] === undefined
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                }`}
              >
                Get Results
                <CheckCircle className="h-4 w-4 ml-2" />
              </button>
            ) : (
              <button
                onClick={nextQuestion}
                disabled={answers[question.id] === undefined}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-colors ${
                  answers[question.id] === undefined
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                }`}
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
