"use client"
import { useState } from "react"
import { Brain, AlertCircle, Loader2, TrendingUp, BarChart3 } from "lucide-react"
import Link from "next/link"

const features = [
  { name: "HADS_3", values: [0, 1, 2, 3], label: "HADS Depression Scale - Item 3" },
  { name: "CBTS_20", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 20" },
  { name: "CBTS_22", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 22" },
  { name: "HADS_11", values: [0, 1, 2, 3], label: "HADS Anxiety Scale - Item 11" },
  { name: "CBTS_21", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 21" },
  { name: "Age_bb", values: [1, 2, 3], label: "Age Category" },
  { name: "CBTS_19", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 19" },
  { name: "HADS_9", values: [0, 1, 2, 3], label: "HADS Anxiety Scale - Item 9" },
  { name: "HADS_7", values: [0, 1, 2, 3], label: "HADS Depression Scale - Item 7" },
  { name: "IBQ_R_VSF_16_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Distress to Limitations" },
  { name: "CBTS_16", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 16" },
  { name: "HADS_13", values: [0, 1, 2, 3], label: "HADS Depression Scale - Item 13" },
  { name: "CBTS_M_6", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale Modified - Item 6" },
  { name: "IBQ_R_VSF_9_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Activity Level" },
  { name: "IBQ_R_VSF_4_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Fear Response" },
  { name: "CBTS_13", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 13" },
  { name: "IBQ_R_VSF_29_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Soothability" },
  { name: "CBTS_15", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 15" },
  { name: "CBTS_M_12", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale Modified - Item 12" },
  { name: "HADS_1", values: [0, 1, 2, 3], label: "HADS Anxiety Scale - Item 1" },
  { name: "IBQ_R_VSF_32_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Duration of Orienting" },
  { name: "CBTS_M_3", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale Modified - Item 3" },
  { name: "IBQ_R_VSF_3_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Distress to Novelty" },
  { name: "IBQ_R_VSF_17_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Smiling and Laughter" },
  { name: "CBTS_17", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 17" },
  { name: "IBQ_R_VSF_10_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Falling Reactivity" },
  { name: "IBQ_R_VSF_33_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Cuddliness" },
  { name: "night_awakening_number_bb1", values: [0, 1, 2, 3, 4, 5, 6, 7, 8, 10], label: "Number of Night Awakenings" },
  { name: "IBQ_R_VSF_28_bb1", values: [1, 2, 3, 4, 5, 6, 7], label: "Infant Behavior - Perceptual Sensitivity" },
  { name: "CBTS_14", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 14" },
  { name: "HADS_5", values: [0, 1, 2, 3], label: "HADS Depression Scale - Item 5" },
  { name: "CBTS_M_10", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale Modified - Item 10" },
  { name: "CBTS_18", values: [0, 1, 2, 3], label: "Childbirth Trauma Scale - Item 18" },
]

export default function MLBasedPage() {
  const [formData, setFormData] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [prediction, setPrediction] = useState(null)
  const [error, setError] = useState(null)

  const handleInputChange = (feature, value) => {
    setFormData((prev) => ({
      ...prev,
      [feature]: Number.parseInt(value),
    }))
  }

  const getCompletionPercentage = () => {
    const completed = Object.keys(formData).length
    return Math.round((completed / features.length) * 100)
  }

  const isFormComplete = () => {
    return Object.keys(formData).length === features.length
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isFormComplete()) {
      setError("Please complete all fields before submitting.")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/ml-predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to get prediction")
      }

      const result = await response.json()
      setPrediction(result)
      setShowResults(true)
    } catch (err) {
      setError("Failed to get prediction. Please try again.")
      console.error("Prediction error:", err)
    } finally {
      setIsLoading(false)
    }
  }

  const getRiskLevel = (probability) => {
    if (probability < 0.3) return { level: "Low", color: "text-green-600", bgColor: "bg-green-100" }
    if (probability < 0.7) return { level: "Moderate", color: "text-yellow-600", bgColor: "bg-yellow-100" }
    return { level: "High", color: "text-red-600", bgColor: "bg-red-100" }
  }

  if (showResults && prediction) {
    const risk = getRiskLevel(prediction.probability)

    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">ML Prediction Results</h1>
              <p className="text-gray-600">Advanced machine learning analysis complete</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  {(prediction.probability * 100).toFixed(1)}%
                </div>
                <div className="text-gray-600">PPD Risk Probability</div>
              </div>
              <div className="text-center">
                <div
                  className={`inline-block px-6 py-3 rounded-full ${risk.bgColor} ${risk.color} font-semibold text-lg`}
                >
                  {risk.level} Risk
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Model Performance Metrics
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{prediction.confidence.toFixed(1)}%</div>
                  <div className="text-sm text-gray-600">Model Confidence</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">87.3%</div>
                  <div className="text-sm text-gray-600">Model Accuracy</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">33</div>
                  <div className="text-sm text-gray-600">Features Analyzed</div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-blue-800 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2" />
                Key Contributing Factors
              </h3>
              <div className="space-y-2">
                {prediction.topFeatures.map((feature, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-blue-700">{feature.name}</span>
                    <div className="flex items-center">
                      <div className="w-24 bg-blue-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${feature.importance * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-blue-600 font-medium text-sm">
                        {(feature.importance * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-yellow-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-yellow-800">Clinical Interpretation</h3>
              <p className="text-yellow-700 mb-3">{prediction.interpretation}</p>
              <p className="text-yellow-700 text-sm">
                <strong>Note:</strong> This prediction is based on validated clinical scales including HADS (Hospital
                Anxiety and Depression Scale), CBTS (Childbirth Trauma Scale), and IBQ-R (Infant Behavior
                Questionnaire-Revised).
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold mb-3 text-red-800">Important Disclaimer</h3>
              <p className="text-red-700 text-sm">
                This ML-based prediction tool is for research and screening purposes only. It does not replace
                professional medical diagnosis or treatment. Please consult with a qualified healthcare provider for
                proper evaluation, diagnosis, and treatment planning.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/appointment"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-full font-semibold text-center hover:shadow-lg transition-shadow"
              >
                Book Professional Consultation
              </Link>
              <button
                onClick={() => {
                  setShowResults(false)
                  setFormData({})
                  setPrediction(null)
                }}
                className="border-2 border-purple-600 text-purple-600 px-8 py-3 rounded-full font-semibold text-center hover:bg-purple-50 transition-colors"
              >
                Take Assessment Again
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Advanced ML-Based PPD Risk Assessment</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              This comprehensive assessment uses machine learning algorithms trained on validated clinical scales to
              predict postpartum depression risk.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Assessment Progress</span>
              <span className="text-sm text-gray-500">{getCompletionPercentage()}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all duration-300"
                style={{ width: `${getCompletionPercentage()}%` }}
              ></div>
            </div>
          </div>

          {error && (
            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
                <span className="text-red-700">{error}</span>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={feature.name} className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    {index + 1}. {feature.label}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    value={formData[feature.name] || ""}
                    onChange={(e) => handleInputChange(feature.name, e.target.value)}
                    className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent ${
                      formData[feature.name] !== undefined ? "border-green-300 bg-green-50" : "border-gray-300"
                    }`}
                    required
                  >
                    <option value="">Select value...</option>
                    {feature.values.map((value) => (
                      <option key={value} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-blue-800 mb-3">Assessment Information</h3>
              <div className="text-sm text-blue-700 space-y-2">
                <p>
                  <strong>HADS:</strong> Hospital Anxiety and Depression Scale - Measures anxiety and depression
                  symptoms
                </p>
                <p>
                  <strong>CBTS:</strong> Childbirth Trauma Scale - Assesses birth-related trauma experiences
                </p>
                <p>
                  <strong>IBQ-R:</strong> Infant Behavior Questionnaire-Revised - Evaluates infant temperament
                  characteristics
                </p>
                <p>
                  <strong>Scale Range:</strong> Most items use 0-3 scale (0=Never, 1=Sometimes, 2=Often, 3=Always)
                </p>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={!isFormComplete() || isLoading}
                className={`px-12 py-4 rounded-full font-semibold text-lg transition-all ${
                  isFormComplete() && !isLoading
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg"
                    : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <Loader2 className="animate-spin h-5 w-5 mr-2" />
                    Analyzing...
                  </div>
                ) : (
                  "Generate ML Prediction"
                )}
              </button>
            </div>

            <div className="text-center text-sm text-gray-500">
              Complete all {features.length} fields to generate your personalized risk assessment
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
