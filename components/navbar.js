"use client"
import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isPredictionOpen, setIsPredictionOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <div className="h-8 w-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PPD</span>
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">PPD Platform</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Home
            </Link>

            <div className="relative">
              <button
                onClick={() => setIsPredictionOpen(!isPredictionOpen)}
                className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium flex items-center transition-colors"
              >
                Prediction
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              {isPredictionOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-md shadow-lg py-1 z-50">
                  <Link
                    href="/predict/questionnaire"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                    onClick={() => setIsPredictionOpen(false)}
                  >
                    Questionnaire-Based Prediction
                  </Link>
                  <Link
                    href="/predict/ml-based"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                    onClick={() => setIsPredictionOpen(false)}
                  >
                    ML-Based Prediction
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/appointment"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Make Appointment
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Who We Are
            </Link>
            <Link
              href="/contact"
              className="text-gray-700 hover:text-purple-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-purple-600 p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link
                href="/"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/predict/questionnaire"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Questionnaire Prediction
              </Link>
              <Link
                href="/predict/ml-based"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                ML-Based Prediction
              </Link>
              <Link
                href="/appointment"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Make Appointment
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Who We Are
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-purple-600 block px-3 py-2 text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
